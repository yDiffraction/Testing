# Training a Machine Learning Bot for Tichu — Research & Recommendations

*Research summary, July 2026. Based on published Tichu-specific work and the state of the art
in structurally similar card games (DouDizhu, GuanDan, Big Two, Mahjong).
No code — methods, parameters, and trade-offs only.*

---

## TL;DR — The Recommended Recipe

**Behavioral Cloning (BC) on your 2M human games → PPO self-play fine-tuning with an
opponent pool → (optional) perfect-information distillation and a search layer on top.**

This is not speculation: it is the exact pipeline that produced the two strongest published
Tichu agents ([Müller 2020, ETH Zürich](https://pub.tik.ee.ethz.ch/students/2020-FS/SA-2020-19.pdf)
and [Wyss 2024, University of Bern](https://prg.inf.unibe.ch/wp-content/uploads/2024/08/BA_NicolasWyss.pdf)),
and it is the same architecture-of-training used by [Suphx](https://arxiv.org/abs/2003.13590)
(Microsoft's superhuman Mahjong bot, which also started from human game logs) and refined by
[PerfectDou](https://arxiv.org/abs/2203.16406) (state-of-the-art DouDizhu). Your 2M-game
dataset is the single biggest asset you have — both Tichu theses found that agents *without*
human-data pretraining stayed drastically weaker even after hundreds of millions of self-play
steps.

Key numbers up front (details and justification below):

| Component | Recommendation |
|---|---|
| Stage 1 | Behavioral cloning, ~10 epochs max with early stopping, Adam, lr 3e-4 → cosine decay, batch 1024 |
| Stage 2 | PPO + GAE self-play, lr 1e-5–5e-5 (post-BC), clip 0.1–0.2, γ 0.99–1.0, GAE λ 0.95, entropy coef 0.01 |
| Network | Shared trunk: history encoder (LSTM or small transformer) + MLP trunk 5–6 layers × 512–1024, ~5–20 M params |
| Action handling | Score-the-action architecture (encode each legal action as a card matrix), **not** a flat action-ID output |
| Tichu/Grand-Tichu calls | Separate supervised win-probability heads with a tunable threshold (~0.75) |
| Self-play | 80 % vs. latest policy, 20 % vs. sampled older policies; checkpoint to pool every ~200k steps |
| Evaluation | Duplicate-hand evaluation (same deals, seats rotated), ≥10k rounds, metric = point differential |

---

## 1. What Is Known About Tichu AI Specifically

Two academic theses have trained Tichu agents end to end, and their findings agree remarkably well:

### Müller 2020 (ETH Zürich) — [Tichu Bot](https://pub.tik.ee.ethz.ch/students/2020-FS/SA-2020-19.pdf)
- **Setup:** simplified Tichu (no straight bombs, no asynchronous/out-of-turn bombs), one round
  per episode, 85 hand-engineered state features, flat action space of 1,415 discrete actions
  with a legal-action mask.
- **Method:** PPO (PPO2/OpenAI-baselines) self-play with a shared policy for both teammates;
  opponent sampling (80 % latest / 20 % older checkpoints saved every 200k steps);
  BC pretraining on scraped Brettspielwelt logs (winning team's actions only, 10 epochs).
- **Network:** MLP with hidden layers 512-1024-2048-1024-512 (found by grid search on the BC task);
  all other PPO hyperparameters left at library defaults.
- **Reward:** own team's round points minus opponents' round points (point differential).
- **Results:** PPO-from-scratch was *worse than pure BC* even after 40M steps (~800k rounds,
  5 days on 16 CPUs). BC-initialized PPO beat pure BC. Adding a **separate supervised
  Tichu-calling model** (win-probability network on the initial 8/14 cards, decision threshold
  0.75) added ~10–20 points/round. A determinize-and-MCTS endgame layer added ~37 points/round
  but only works when the opponents' policy is known. Final agent beat two humans by
  ~21 points/round over 43 rounds — "decent human level."
- **Critical observation:** under pure RL, the agent's Tichu-calling rate **always collapsed to
  zero** (expected value of a call is negative until you're already good, so the policy
  abandons calls before it can learn to win them). This is the single most Tichu-specific
  training pathology and the reason for the separate calling model.

### Wyss 2024 (University of Bern) — [Reinforcement Learning for Tichu](https://prg.inf.unibe.ch/wp-content/uploads/2024/08/BA_NicolasWyss.pdf)
- **Setup:** same style of environment and reward (point differential per round).
- **Method:** systematic comparison of DQN vs. PPO, each with and without BC pretraining
  (Stable-Baselines implementations). BC pretraining used ~4 M expert actions for 10 epochs;
  then 150 M self-play steps per agent (32 CPUs, ~18 M steps/day); same 80/20 opponent sampling.
- **Results:** **PPO + BC > PPO > DQN + BC > DQN**, by wide margins. PPO+BC was the *only*
  agent to beat the rule-based baseline. Notably, pretraining on **larger BC datasets (10 M,
  20 M actions) performed *worse* than 4 M** — attributed to overfitting the cloning stage
  (see §5 for what I think is actually going on and how your 2M-game dataset changes this).
- **Conclusion:** policy-based on-policy RL (PPO) is better suited to Tichu than value-based
  off-policy DQN, and BC pretraining is strongly recommended in both cases.

### What neither thesis solved (your opportunity)
1. Both used **simplified rules** (no straight bombs / asynchronous bombs) because a flat action
   space breaks on full Tichu's ~10⁹ possible combinations. The fix is known (see §3.2).
2. Neither did serious **belief modeling / hidden-information reasoning** — both name it as the
   main missing piece for superhuman play.
3. Both were CPU-bound on a slow environment (~10–18 M steps/day). Simulator speed was the
   effective ceiling on final strength.

---

## 2. What the Neighbouring Games Teach Us

Tichu's closest published relatives, in increasing order of similarity:

- **Big Two** — 4-player climbing game, no teams. [Charlesworth 2018](https://arxiv.org/abs/1808.10442)
  showed plain PPO self-play reaches beyond-amateur-human play. Confirms PPO self-play works
  for climbing/shedding games at all.
- **DouDizhu** — 3-player, one-vs-two, same combination-climbing core.
  [DouZero (ICML 2021)](https://arxiv.org/abs/2106.06135) reached top-of-leaderboard play
  *from scratch* with **Deep Monte-Carlo (DMC)**: sampled Monte-Carlo returns + a Q-network
  that **takes the action itself as an encoded input** (4×15 card matrix) instead of having
  one output per action. LSTM over move history + 6-layer MLP of width 512; days of training
  on 1 server / 4 GPUs / 48 actors. The action-encoding idea is the key export for Tichu.
  [PerfectDou (NeurIPS 2022)](https://arxiv.org/abs/2203.16406) then beat DouZero with
  **PPO + GAE** and **perfect-information distillation**: the *critic* sees everyone's hands
  during training (perfect information), the *actor* sees only legal observations, so at play
  time nothing is cheating. It needed **an order of magnitude fewer samples** than DouZero.
- **GuanDan** — 4-player, partnership, ~108 cards; the closest structural relative of Tichu.
  [DanZero / DanZero+ (2023)](https://arxiv.org/abs/2312.02561) used DouZero-style DMC first,
  then added a **PPO layer that picks among the top-k candidate actions proposed by the DMC
  value network** — solving the huge-action-space problem for PPO. This two-tier trick is
  directly applicable to full-rules Tichu.
- **Mahjong** — 4-player, imperfect information, human-log-rich. [Suphx (2020)](https://arxiv.org/abs/2003.13590)
  is the closest match *to your data situation*: supervised learning on human platform logs
  first (their discard model hit ~77 % top-1 accuracy), then policy-gradient self-play with
  two Tichu-relevant tricks: **global reward prediction** (a learned per-round reward signal
  for a multi-round match — Tichu-to-1000-points has exactly this structure) and **oracle
  guiding** (start the RL critic/policy with perfect information, anneal it away — the
  ancestor of PerfectDou's distillation).

---

## 3. The Recommended Method in Detail

### 3.0 Design decisions to make *before* training (these matter more than any hyperparameter)

**Episode = one round, reward = point differential.** Both theses: reward is
(your team's round points) − (opponents' round points), delivered at round end. The
differential form matters — it rewards *denying* the opponents a Tichu, which pure own-score
rewards do not. Treat the match-to-1000 as a sequence of independent rounds initially;
add a Suphx-style global reward predictor later if you want match-aware risk-taking
(e.g. calling a desperate Grand Tichu when trailing 950–700).

**State encoding.** Card multisets as rank-count vectors/matrices (Tichu: 13 ranks × 4 suits
+ 4 specials; suits only matter for straight bombs, so a 17-value count vector in [0..4] plus
a small suit feature for flush potential is enough). Include: own hand, cards received/given in
the exchange, per-player remaining-card counts, current trick (type / height / length / points
/ leader), announced Tichus/Grand Tichus, per-rank played-card counts, and "player X passed on
combination Y at height Z" features. Müller's 85-feature list (Appendix A.2 of the thesis) is a
proven, compact starting point. Feed the *recent move history* (last ~15–30 moves as encoded
card matrices) through an LSTM or small transformer instead of hand-engineering all history
features — that is DouZero's approach and it outperformed pure feature engineering.

**Action representation — the most important architectural decision.**
Do **not** use a flat softmax over all possible actions. It caps you at simplified rules
(Müller: 1,415 actions after deleting straight bombs; full Tichu ≈ 10⁹ combinations) and
generalizes poorly. Instead use the **DouZero scheme**: enumerate the *legal* actions each
turn (typically a few dozen), encode each one as a card matrix, and have the network **score
(state, action) pairs**. This handles the full rule set including straight bombs, generalizes
across similar combinations, and makes the wish/dragon-gift/trading sub-decisions just more
scored actions. If you later want PPO over a huge action space, use the DanZero+ trick:
a value network proposes top-k candidates, PPO picks among them.

**Handle bombs' asynchrony explicitly.** Both theses cut out-of-turn bombs to keep the
environment turn-based. For a bot that plays real Tichu you eventually need them: model an
"interrupt phase" as a cheap extra decision point (only players holding a bomb are queried).
Do this from the start if your target is real play; the retrofit is painful.

**Four decision contexts, one network (with heads) or four networks.** Grand-Tichu call
(8 cards), Tichu call, card exchange, trick play. Suphx used five separate models for its
contexts; Müller found a dedicated supervised call model beat learning calls via RL. Minimum
viable split: one main play/exchange network + **separate supervised call heads** (see 3.1).

**Build the fastest simulator you can.** Every published Tichu effort was throughput-limited
(legal-move generation is the hotspot). DouZero's from-scratch success was substantially about
cheap, parallel rollouts. Budget real effort here; it buys more strength than any tuning.

### 3.1 Stage 1 — Behavioral Cloning on the 2M games

Your 2M full games ≈ 2M rounds × ~70–120 decisions/player ≈ on the order of **10⁸ state-action
pairs** — an order of magnitude more than Wyss's best-performing BC set. This is enough to
train a genuinely strong cloned policy (Suphx territory), not just an initializer.

- **Objective:** cross-entropy over the legal actions (mask illegal ones), one model per
  decision context or a shared trunk with context heads.
- **Data filtering (important):** your players are *average*, so decide what you clone:
  - Baseline (proven): keep only the **winning team's** actions per round (both theses did this).
  - Better, if the logs have ratings/outcomes: **weight samples** by player rating or round
    outcome, or train on everything and add a small "win-quality" conditioning feature
    (clone-then-condition beats discarding data).
  - Deduplicate trivial forced moves (single legal action) or down-weight them — they inflate
    accuracy while teaching nothing.
- **Splits:** hold out by *game* (not by state) — e.g. 98 / 1 / 1 % train/val/test. States
  within a game are correlated; splitting by state leaks.
- **Call heads:** train Grand-Tichu (input: 8 cards) and Tichu (input: 14 cards) binary
  classifiers predicting "this hand finishes first," on *all* hands in the dataset (balanced
  by under-sampling, per Müller). At play time call when p > threshold; grid-search the
  threshold in self-play (Müller's optimum: **0.75** for both).
- **What to expect:** top-1 accuracy on non-forced play decisions in the ~55–75 % range is
  normal and good (Suphx's discard model: 76.7 %). Don't chase accuracy past the point where
  validation loss flattens — the RL stage fixes cloning's compounding-error problem.

**BC hyperparameters (starting point):**

| Parameter | Value | Notes |
|---|---|---|
| Optimizer | Adam / AdamW | AdamW with weight decay 1e-4 if overfitting |
| Learning rate | 3e-4, cosine decay to ~1e-5 | Standard supervised regime |
| Batch size | 1024 (512–4096 fine) | Larger is fine with this much data |
| Epochs | ≤ 10, early stopping on val loss | Wyss saw degradation past this; 1–3 epochs may suffice at 10⁸ samples |
| Dropout | 0.1 | On MLP trunk |
| Label smoothing | 0.05–0.1 | Helps the subsequent RL stage (softer policy → better exploration) |
| Loss | Masked cross-entropy | Never let illegal actions receive gradient as negatives beyond the mask |

### 3.2 Stage 2 — PPO Self-Play Fine-Tuning

Initialize the PPO policy from the BC network (and the value head from scratch or from a
short value-pretraining pass on dataset returns). Then:

- **Self-play protocol:** shared policy for both teammates; **opponent sampling 80 % latest /
  20 % uniformly sampled past checkpoints**, checkpointing into the pool every ~200k steps.
  This exact protocol worked in both theses and descends from OpenAI Five; it prevents
  strategy collapse (forgetting how to beat older styles).
- **Anchor to the human prior:** add a **KL penalty toward the frozen BC policy**
  (coefficient ~0.01–0.1, annealed toward 0 over training). This is the single best guard
  against the two documented failure modes: catastrophic forgetting of human-like play early
  in RL, and the Tichu-call collapse. If you use the separate call heads, you can instead
  simply *remove calling from the RL action space* (Müller's "Tichu Model (Training)" variant —
  his best agent).
- **Critic with perfect information (recommended, cheap, legal):** let the *value network*
  see all four hands during training (PerfectDou-style distillation / Suphx oracle guiding).
  The actor never sees hidden cards, so the deployed bot is honest, but the advantage
  estimates become dramatically less noisy — this is the main reason PerfectDou needed 10×
  fewer samples than DouZero.

**PPO hyperparameters (starting point):**

| Parameter | Value | Notes |
|---|---|---|
| Learning rate | **1e-5 – 5e-5** when starting from BC | The most common way to destroy a BC init is the default 3e-4. From scratch: 1e-4–3e-4 |
| Clip range ε | 0.1–0.2 | Start 0.2; drop to 0.1 if evaluation oscillates |
| Discount γ | 0.99 (up to 1.0) | Episode = 1 round, ~70–120 steps, terminal-only reward → γ near 1 |
| GAE λ | 0.95 | PerfectDou's setting |
| Entropy coefficient | 0.01 | See §6 — this one you *will* touch |
| Value loss coefficient | 0.5 | Standard |
| Rollout per update | ≥ 100k env steps (large!) | Card-deal variance is huge; small rollouts give garbage advantages. Use duplicate deals across parallel envs if possible |
| Minibatch size | 4096–16384 | |
| Epochs per batch | 2–4 | More → stale-data policy churn |
| Grad-norm clip | 0.5–1.0 | |
| KL-to-BC coefficient | 0.01–0.1, annealed | See above |
| Total budget | 100 M–1 B env steps | Wyss: 150 M steps on 32 CPUs ≈ 8 days; more helps monotonically in both theses |
| Checkpoint-to-pool interval | ~200k steps | |

**Network (shared by both stages):**

| Component | Recommendation |
|---|---|
| History encoder | LSTM (hidden 128–512) over last ~15–30 encoded moves, or a 2–4-layer transformer encoder (d_model 256, 4–8 heads) — transformer preferred at your data scale |
| Trunk | MLP 5–6 layers × 512–1024, residual connections + LayerNorm (Müller's grid search landed at 512-1024-2048-1024-512; DouZero used 6×512) |
| Heads | Per-action scorer (state × encoded-action → logit) for play/exchange; value head; separate small MLPs (2 layers, 48–96 units, per Müller) for the two call heads |
| Size | ~5–20 M parameters — deliberately small; inference speed feeds self-play throughput |

### 3.3 Stage 3 (Optional) — Search on Top

Once the network is strong, a search layer adds real strength at inference cost:

- **Determinized MCTS in the endgame** (Müller: +37 pts/round when opponent hands could be
  inferred; start search when the number of consistent hidden-hand distributions drops below
  ~1000). Use the policy network itself as the rollout/prior policy.
- **Belief-weighted sampling:** sample hidden hands consistent with observed passes/plays,
  weighted by the BC policy's likelihood of the observed actions (a human-behavior model is
  exactly what your dataset gives you), then average action values across samples.
- This is also the component to skip entirely if you want a cheap, fast bot — both theses
  reached "decent human level" without it.

---

## 4. Alternatives (Ranked)

1. **Deep Monte-Carlo self-play from scratch (DouZero-style).** Q-network over (state,
   encoded action), ε-greedy actors, raw Monte-Carlo returns, distributed actors.
   *Pros:* simplest algorithm that reached superhuman DouDizhu; no BC stage needed; handles
   huge action spaces natively; unbiased values suit sparse terminal rewards.
   *Cons:* ignores your 2M-game asset; high variance → needs many more samples (DouZero:
   days on 4 GPUs / 48 actors for a *simpler* game); no published Tichu result.
   **When to prefer it:** if your dataset turns out unusable (parsing/quality issues) or you
   want a fully independent baseline to measure the human prior against. You can still warm-start
   the DMC Q-network from BC.
2. **DMC + PPO hybrid (DanZero+-style).** Train DMC first; then PPO chooses among the DMC
   net's top-k (k ≈ 5–10) candidate actions. Current state of the art in GuanDan, Tichu's
   nearest relative. More engineering, best ceiling for full-rules Tichu.
3. **Offline RL on the dataset (CQL / IQL / Decision Transformer)** instead of plain BC:
   learns from the *outcomes* in the logs, not just the actions, so it can exceed average-player
   level without any simulator. *Cons:* markedly finickier to tune; for games, BC + online
   self-play has empirically dominated. Worth it only if a self-play simulator is off the table.
4. **DQN / value-based off-policy RL.** Tested head-to-head on Tichu by Wyss and **lost
   clearly to PPO** with and without BC. Not recommended (DMC's success shows the issue is
   bootstrapping + flat action outputs, not value-learning per se).
5. **Pure MCTS / ISMCTS with determinization, no learning.** Works for Mini-Tichu
   ([Castelein, Leiden](https://theses.liacs.nl/pdf/KoenCastelein.pdf)); too slow and too weak
   at full scale to be the main engine — use search as a layer on a learned policy (§3.3), not
   as the bot.
6. **NFSP / CFR-style equilibrium methods.** Theoretically principled for imperfect
   information, but Tichu's state/action space and 4-player team structure put exact or even
   deep CFR variants out of practical reach; no published success on any game of this size class.

---

## 5. Which Parameters Will Need Adjustment — and When

Ordered by how likely you are to actually face the problem:

1. **Post-BC PPO learning rate (and KL-to-BC coefficient).**
   *Symptom:* evaluation vs. the frozen BC agent *drops sharply* in the first few million RL
   steps, or play becomes degenerate (all singles — Müller's from-scratch pathology).
   *Fix:* halve the LR (toward 1e-5), raise the KL coefficient. Conversely, if the policy is
   pinned (ratio never leaves [1−ε, 1+ε], entropy flat, no improvement over BC after ~20 M
   steps), lower the KL coefficient / raise LR.
2. **Entropy coefficient.**
   *Symptom of too low:* premature determinism — combination diversity per round collapses
   (track the combination-frequency curves both theses plotted), Tichu-call rate → 0.
   *Symptom of too high:* value loss fine but match results stay noisy-random.
   Adjust ×3 in the indicated direction; this and LR are the two dials you'll touch most.
3. **Tichu-call threshold (the 0.75).** Re-tune by self-play grid search **every time the
   play policy improves materially** — a stronger play policy converts more marginal hands, so
   the optimal threshold drifts down. If you keep calls inside RL instead: watch the call-rate
   metric from step 1; the documented failure is collapse-to-zero, and the fix is the separate
   head or a call-specific reward-shaping bonus.
4. **Rollout size / number of parallel environments.**
   *Symptom:* advantage estimates and eval scores swing wildly between updates even at low LR.
   Card-deal luck is enormous (expected |round score| swing ≫ typical skill edge of a few
   points). Double the rollout, and/or use mirrored duplicate deals inside a batch — this is
   variance reduction for free.
5. **BC epochs / dataset weighting.**
   *Symptom:* val loss rises while train loss falls (classic overfit — Wyss hit it at 10 M+
   actions with a fixed 10-epoch schedule); or the cloned bot plays "average-player mistakes"
   very confidently.
   *Fix:* early stopping (let validation, not an epoch count, decide); strengthen
   winner-only/rating filtering. Remember the ceiling: BC can at best play like your average
   players — if the BC bot plateaus below the rule-based baseline, don't fight it in Stage 1;
   Stage 2 is where it gets fixed.
6. **Clip range ε.** Lower 0.2 → 0.1 if performance oscillates between checkpoints late in
   training (policy churning around an optimum). Rarely needs raising.
7. **Discount γ.** Only relevant if you move from round-episodes to full-match episodes
   (to learn 1000-point match strategy): then γ = 1.0 within a round + a Suphx-style global
   reward predictor across rounds beats naively discounting through 1000+ steps.
8. **Opponent-pool ratio (80/20) and checkpoint interval.**
   *Symptom:* agent beats its predecessor but *loses to much older checkpoints or the rule
   agent* (strategy cycling). Increase the past-opponent share toward 30–40 % and/or keep more
   diverse checkpoints. If learning seems slowed by too-weak past opponents, prune the pool's
   oldest entries instead of reducing the ratio.
9. **Oracle/perfect-information annealing (if you use Suphx-style oracle features in the
   actor rather than critic-only):** anneal the dropout of hidden features to zero too fast and
   you lose the benefit; too slow and the final agent depends on features it won't have at play
   time. Critic-only perfect information (PerfectDou) avoids this dial entirely — one more
   reason it's the recommended variant.

---

## 6. Evaluation Methodology (Do This or Your Comparisons Are Noise)

- **Duplicate-hand evaluation:** fixed set of pre-generated deals; play each deal twice with
  hands rotated one seat, so team A gets team B's cards in the replay. Cancels deal luck.
  (Used identically in both theses.)
- **≥ 10,000 rounds per matchup**; metric = mean point differential per round (0 ⇒ equal
  strength; both theses' final agents beat their BC baselines by ~10–40 points/round, humans
  by ~20).
- **Fixed baseline ladder:** random agent, rule-based agent (never calls, dumps two lowest
  cards to opponents / highest to partner, plays lowest legal combination, leads longest),
  frozen BC agent, and each prior checkpoint. Track the whole ladder over training, not just
  "vs. latest."
- **Track behavioral metrics, not just score:** combination-type frequencies per round,
  pass rate, Tichu/Grand-Tichu call rate *and* call success rate. These diagnose the failure
  modes in §5 several million steps before the score does.

## 7. Compute Expectations

- Both Tichu theses trained on **CPUs only** (16–32 cores), because the environment, not the
  network, was the bottleneck: ~10–18 M env steps/day, 5–8 days per agent. Results: decent-human
  level.
- DouZero-class results took ~days on 1 server with 4 GPUs + 48 CPU actor threads — with a much
  faster simulator. If you write a vectorized/compiled simulator (bitmask card sets; see also
  GPU-native simulators like [Mahjax](https://arxiv.org/html/2605.20577) for the pattern), a
  single modern GPU box gets you into the hundreds of millions of steps in days, which per §3.2
  is the budget where PPO+BC visibly keeps improving.
- Stage 1 BC on ~10⁸ samples is a routine single-GPU job (hours to ~2 days depending on size).

---

## Sources

**Tichu-specific**
- [Müller 2020 — Tichu Bot (ETH Zürich, semester thesis)](https://pub.tik.ee.ethz.ch/students/2020-FS/SA-2020-19.pdf) · [playable demo](https://tichu-ai.netlify.app/)
- [Wyss 2024 — Reinforcement Learning for Tichu (University of Bern, bachelor thesis)](https://prg.inf.unibe.ch/wp-content/uploads/2024/08/BA_NicolasWyss.pdf)
- [Castelein — Determinization for MCTS in Mini-Tichu (Leiden)](https://theses.liacs.nl/pdf/KoenCastelein.pdf)
- [Combining deliberation and reactive behavior for AI players in Mini-Tichu (FDG 2013)](https://www.academia.edu/3214092/Combining_deliberation_and_reactive_behavior_for_AI_players_in_the_Mini_Tichu_card_game_FDG_2013_)

**Closely related games**
- [DouZero: Mastering DouDizhu with Self-Play Deep Reinforcement Learning (ICML 2021)](https://arxiv.org/abs/2106.06135) · [code](https://github.com/kwai/DouZero)
- [PerfectDou: Dominating DouDizhu with Perfect Information Distillation (NeurIPS 2022)](https://arxiv.org/abs/2203.16406)
- [DanZero+: Dominating the GuanDan Game through Reinforcement Learning (2023)](https://arxiv.org/abs/2312.02561) · [DanZero (2022)](https://arxiv.org/abs/2210.17087)
- [Suphx: Mastering Mahjong with Deep Reinforcement Learning (2020)](https://arxiv.org/abs/2003.13590)
- [Charlesworth 2018 — Self-Play RL for a Four-Player Game of Imperfect Information (Big Two)](https://arxiv.org/abs/1808.10442)
- [DouZero+: Opponent Modeling and Coach-guided Learning (2022)](https://arxiv.org/pdf/2204.02558)

**Algorithms**
- [Schulman et al. 2017 — Proximal Policy Optimization](https://arxiv.org/abs/1707.06347)
- [Lerer et al. 2019 — Improving Policies via Search in Cooperative Partially Observable Games](https://arxiv.org/abs/1912.02318)
- [Dulac-Arnold et al. 2016 — Deep RL in Large Discrete Action Spaces](https://arxiv.org/abs/1512.07679)
