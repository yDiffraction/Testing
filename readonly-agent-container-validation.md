# Idea Validation: Read-Only Container for AI Agents

**Research date:** 2026-08-03

**The idea as stated:** Put an AI agent in a container where it can run anything it normally runs, but every operation that would modify a file on the system is cut out. The agent can debug your OS or inspect confidential files, and it *physically cannot* damage anything.

**Verdict:** The instinct is correct and matches where the industry landed — but the literal formulation has one flaw that breaks the stated use case, and one blind spot that makes it less safe than it feels. The commodity part already ships as a command-line flag. The part worth building is adjacent to what's described.

---

## TL;DR

| Claim in the idea | Assessment |
|---|---|
| "Isolate the agent in a container so it can't touch the host" | **Correct, and already the default.** A container without bind mounts already can't reach host files. This is solved. |
| "Cut out anything that modifies any file" | **This is the flaw.** Debugging is write-heavy. A truly read-only FS fails at the exact task you want it for. |
| "Then it physically cannot cause damage" | **Blind spot.** Read-only stops *corruption*, not *leakage*. The dominant real-world agent incident is exfiltration, which read-only does nothing about. |
| "This is a new thing to build" | **No.** `docker run --read-only`, Landlock, and Anthropic's own `sandbox-runtime` all exist. Don't rebuild the flag. |
| Where the actual gap is | **The write-promotion + audit workflow**, not the sandbox itself. See section 5. |

---

## 1. The commodity problem: this is a flag, not a product

Everything in the core description already ships:

- **[Docker `--read-only`](https://docs.docker.com/engine/reference/commandline/run/)** — one flag makes the container root filesystem read-only, preventing changes to any part of the running container not mounted to the host or tmpfs. See [How to Run Read-Only Docker Containers](https://oneuptime.com/blog/post/2026-01-16-docker-read-only-containers/view), [LinuxServer.io's guide](https://docs.linuxserver.io/misc/read-only/), and [Thorsten Hans on read-only filesystems in Docker and Kubernetes](https://www.thorsten-hans.com/read-only-filesystems-in-docker-and-kubernetes/). It is a [Datadog default security rule](https://docs.datadoghq.com/security/default_rules/byb-wyq-f3q/) and a first-class field in [AWS Batch (`readonlyRootFilesystem`)](https://docs.aws.amazon.com/sdk-for-kotlin/api/latest/batch/aws.sdk.kotlin.services.batch.model/-container-properties/readonly-root-filesystem.html).
- **[`@anthropic-ai/sandbox-runtime`](https://www.npmjs.com/package/@anthropic-ai/sandbox-runtime)** — Anthropic open-sourced this in November 2025. Enforces filesystem *and* network restrictions without a full container, using bubblewrap on Linux and Seatbelt on macOS.
- **OpenAI Codex CLI** — ships read-only / auto / full-access modes backed by Landlock + seccomp on Linux and Seatbelt on macOS.
- **Managed sandbox vendors** — [Modal](https://modal.com/resources/best-code-execution-sandboxes-ai-agents), [Vercel Sandbox](https://northflank.com/blog/how-to-sandbox-ai-agents) (production-ready managed microVMs as of January 2026), [Northflank](https://northflank.com/blog/how-to-sandbox-ai-agents), [Bunnyshell](https://www.bunnyshell.com/guides/coding-agent-sandbox/), [Firecrawl](https://www.firecrawl.dev/blog/ai-agent-sandbox), [Cosmonic](https://cosmonic.com/blog/ai-sandbox-guide/).

**Implication:** if the pitch is "a container where the agent can't write," the honest answer is that this is `docker run --read-only --tmpfs /tmp` and has been for a decade. The idea needs to be about something further up the stack to be worth building.

---

## 2. The flaw: "no writes at all" breaks debugging specifically

This is the most important correction. Debugging is not a read-only activity. A fully read-only filesystem breaks:

- **Package managers** — `pip install`, `npm install`, `apt-get` all need to write. You cannot install the diagnostic tool you needed.
- **Compilers and build systems** — object files, link artifacts, incremental caches.
- **Git** — `.git/index`, refs, objects. Even `git status` writes the index.
- **Test runners** — temp dirs, coverage output, snapshot files.
- **Ordinary programs** — most need `$HOME/.cache`, `$HOME/.config`, or `/tmp` just to start. SQLite needs journal files next to the DB. Many CLIs crash on a read-only `$HOME` with unhelpful errors.

The practical failure mode is well documented — see [Docker Read-only Containers: Harden Without Breaking Your App](https://cr0x.net/en/docker-read-only-containers-hardening/). You start with a clean read-only policy, hit a wall, add `--tmpfs /tmp`, hit another, add `--tmpfs /home/agent/.cache`, then `/var/log`, then `/run`… and the policy becomes swiss cheese with no coherent security story.

**The specific irony:** the use case in the pitch is "let the agent debug your OS or a confidential-file problem." That is precisely the workload that read-only breaks hardest, because diagnosis means installing tools, running builds, and reproducing state.

---

## 3. The reframe that actually works: ephemeral writes, not zero writes

The goal is not "the agent never writes." The goal is **"nothing the agent writes reaches anything I care about."** Those are very different, and the second one is both safer and usable.

Mechanism: copy-on-write. The agent writes freely; writes land in a throwaway layer.

- **Docker already does this by default.** A container's writable layer is discarded when the container is removed. A container with no bind mounts *already* satisfies "he physically cannot modify my real files" — which is the actual requirement in the pitch. `--read-only` on top of that adds little for host protection and costs most of the usability.
- **overlayfs** — mount the real directory as `lowerdir`, give the agent an `upperdir` in tmpfs. The agent sees a normal read-write filesystem. The host never changes. The `upperdir` *is* the complete diff of everything it touched.
- **Per-task filesystem snapshots** (btrfs/ZFS) — same idea, rollback instead of discard.

This preserves the whole point ("it physically cannot damage my system") while letting `pip install` work. The read-only surface should then be applied *selectively* — to the host mounts and system paths that must never change — not globally.

---

## 4. The blind spot: read-only stops corruption, not leakage

This is where the idea is not just incomplete but potentially misleading, because it creates confidence in the wrong place.

The pitch mentions **confidential files**. Under a read-only policy, the agent can still *read* every one of them. And if it can execute anything and reach the network, that's the entire exfiltration path. The consensus finding across current guidance is blunt: sandboxing without egress control just gives an attacker a nicely isolated place to still phone home. Read-only filesystems alone are insufficient — you need filesystem restrictions **and** strict network egress control.

Concrete vectors that a read-only filesystem does nothing about:

- **Indirect prompt injection → exfiltration.** A hidden instruction in a GitHub issue comment, a dependency README, or a fetched web page gets the agent to `curl` your secrets to an attacker endpoint. This is not theoretical: Claude Code itself has had [documented network sandbox allowlist bypasses enabling data exfiltration](https://oddguan.com/blog/second-time-same-sandbox-anthropic-claude-code-network-allowlist-bypass-data-exfiltration/), and there's [published research on exfiltrating via agents' web search tools](https://arxiv.org/pdf/2510.09093).
- **Credentials in the environment.** `env` is a read operation. API keys, cloud tokens, and DB URLs are usually the most valuable thing in the container and are perfectly readable.
- **Writes to remote state.** `git push --force`, `aws s3 rm`, `curl -X DELETE`, `kubectl delete`, dropping a production table. Every one of these is destructive and none touches the local filesystem. A read-only FS gives zero protection here — and if credentials are mounted, this is the highest-damage path available.
- **Non-filesystem local damage** — fork bombs, resource exhaustion, signals to other processes. [Landlock is explicitly filesystem-only](https://news.lavx.hu/article/why-docker-fails-as-an-ai-agent-sandbox-and-how-linux-s-landlock-offers-safer-coding) and does not restrict networking, signals, or process interactions.

**Ranking by real-world impact, roughly inverted from the pitch's emphasis:**

1. Network egress allowlist (deny by default)
2. Credential scoping — don't mount secrets the task doesn't need
3. Ephemeral/COW filesystem
4. Read-only system paths
5. Resource limits

Guidance worth reading here: [NVIDIA's practical sandboxing guidance for agentic workflows](https://developer.nvidia.com/blog/practical-security-guidance-for-sandboxing-agentic-workflows-and-managing-execution-risk/) and the [Agent Platform Security Checklist](https://hi120ki.github.io/docs/ai-security/agent-platform-security-checklist/).

---

## 5. Where there IS a real gap worth building

The sandbox is commodity. These parts are not, and they're what the idea should become:

**a) Write promotion / diff review.** The agent works in an ephemeral overlay. At the end you get a reviewable changeset of every file it created, modified, or deleted — and you selectively promote to the real filesystem. This is "git for the agent's side effects." It converts the pitch's binary (agent can write / agent cannot write) into the thing people actually want: *the agent works normally, and nothing lands without approval.*

**b) Attempt auditing.** Not just what the agent changed, but what it *tried* to touch and was denied. "Your debugging agent attempted to read `~/.aws/credentials` and open a socket to an unlisted host" is genuinely valuable signal, and nobody surfaces it well today.

**c) Ergonomics for read-mostly debugging.** Pre-warmed package caches, tmpfs mounted at the right paths, a seeded local mirror — so the restricted environment doesn't fail on `pip install` in the first thirty seconds. This is unglamorous and is the actual reason people disable their sandboxes.

**d) One policy across FS + network + credentials.** Today these are three separate config surfaces in three different tools. Unifying them per-task is a real product.

---

## 6. If you build it: enforcement layer matters

Do not implement write-blocking in userland. It will be bypassed by accident, never mind on purpose.

| Approach | Verdict |
|---|---|
| `LD_PRELOAD` / FUSE shims intercepting libc | **Don't.** Bypassed by static binaries, Go programs, and any direct syscall. |
| seccomp filtering write syscalls | **Fragile.** Too many paths: `io_uring` (a classic seccomp bypass), `mmap` on a mapped file, `openat2`, `renameat2`, `process_vm_writev`, `/proc/self/mem`. |
| Read-only mounts / overlayfs | **Good.** Kernel-enforced, simple, well understood. |
| [Landlock LSM](https://news.lavx.hu/article/why-docker-fails-as-an-ai-agent-sandbox-and-how-linux-s-landlock-offers-safer-coding) (Linux 5.13+) | **Good and fine-grained.** Per-process, kernel-enforced, no container needed; blocks sensitive paths in read-only mode and prevents execution in `$HOME`. Filesystem only. |
| gVisor / Kata / Firecracker microVM | **Strongest.** [The minimum acceptable tier for untrusted multi-tenant code in 2026](https://northflank.com/blog/how-to-sandbox-ai-agents). Heavier. |

Non-negotiable hardening regardless of layer:

- Drop `CAP_SYS_ADMIN` — otherwise the agent can simply `mount -o remount,rw` and your read-only policy evaporates.
- `--security-opt no-new-privileges`, rootless where possible, non-root UID.
- Deny-by-default egress, allowlist explicitly.
- **Verify the boundary holds under nesting.** A real, shipped example: [Codex issue #11316](https://github.com/openai/codex/issues/11316) — when `codex mcp-server` runs inside a multi-agent setup where the outer agent is sandboxed, Codex runs on the host and can read the entire filesystem as the host user. Agent-spawning-agent punches straight through naive sandboxes.

---

## 7. Bottom line

**Keep:** container isolation, ephemeral writes, the instinct that agents touching confidential systems need a hard boundary rather than a prompt-level promise. That instinct is right and is exactly where the industry has converged.

**Change:** "block all writes" → "make all writes ephemeral and reviewable." The first breaks debugging; the second is what you actually wanted, and it's usable.

**Add:** network egress control and credential scoping. Without these, the read-only container is protecting against the less likely and less damaging half of the threat model while leaving the exfiltration path wide open.

**Don't build:** the sandbox primitive. Build the promotion/audit workflow on top of an existing one (`sandbox-runtime`, Landlock, or a microVM vendor).

---

## Sources

- [AI Agent Sandbox: How to Safely Run Autonomous Agents in 2026 — Firecrawl](https://www.firecrawl.dev/blog/ai-agent-sandbox)
- [Best Code Execution Sandboxes for AI Agents in 2026 — Modal](https://modal.com/resources/best-code-execution-sandboxes-ai-agents)
- [How to sandbox AI agents in 2026: MicroVMs, gVisor & isolation strategies — Northflank](https://northflank.com/blog/how-to-sandbox-ai-agents)
- [What Is an Agent Execution Sandbox? — Augment Code](https://www.augmentcode.com/guides/agent-execution-sandbox)
- [Coding Agent Sandbox: Secure Environments for AI-Generated Code — Bunnyshell](https://www.bunnyshell.com/guides/coding-agent-sandbox/)
- [AI Agent Sandboxing: 3 Isolation Patterns for 2026 — Digital Applied](https://www.digitalapplied.com/blog/ai-agent-sandboxing-isolation-patterns-2026)
- [AI Sandbox: The Complete Guide to Sandboxing AI Agents in 2026 — Cosmonic](https://cosmonic.com/blog/ai-sandbox-guide/)
- [Why Docker Fails as an AI Agent Sandbox — and How Linux's Landlock Offers Safer Coding](https://news.lavx.hu/article/why-docker-fails-as-an-ai-agent-sandbox-and-how-linux-s-landlock-offers-safer-coding)
- [Codex issue #11316 — Landlock read restrictions not enforced](https://github.com/openai/codex/issues/11316)
- [Running Containers Read-Only — LinuxServer.io](https://docs.linuxserver.io/misc/read-only/)
- [How to Run Read-Only Docker Containers — OneUptime](https://oneuptime.com/blog/post/2026-01-16-docker-read-only-containers/view)
- [Read-only filesystems in Docker and Kubernetes — Thorsten Hans](https://www.thorsten-hans.com/read-only-filesystems-in-docker-and-kubernetes/)
- [Docker Read-only Containers: Harden Without Breaking Your App — cr0x.net](https://cr0x.net/en/docker-read-only-containers-hardening/)
- [The container's root filesystem should be set to read-only — Datadog](https://docs.datadoghq.com/security/default_rules/byb-wyq-f3q/)
- [AWS Batch `readonlyRootFilesystem`](https://docs.aws.amazon.com/sdk-for-kotlin/api/latest/batch/aws.sdk.kotlin.services.batch.model/-container-properties/readonly-root-filesystem.html)
- [Second Time, Same Sandbox: Claude Code Network Sandbox Bypass Enables Data Exfiltration — Aonan Guan](https://oddguan.com/blog/second-time-same-sandbox-anthropic-claude-code-network-allowlist-bypass-data-exfiltration/)
- [Practical Security Guidance for Sandboxing Agentic Workflows — NVIDIA](https://developer.nvidia.com/blog/practical-security-guidance-for-sandboxing-agentic-workflows-and-managing-execution-risk/)
- [Agent Platform Security Checklist — hi120ki](https://hi120ki.github.io/docs/ai-security/agent-platform-security-checklist/)
- [Exploiting Web Search Tools of AI Agents for Data Exfiltration — arXiv](https://arxiv.org/pdf/2510.09093)
- [Agentic Browser Security: Stop Prompt-Injection Exfil](https://www.buildmvpfast.com/blog/agentic-browser-security-agent-credentials-2026)
