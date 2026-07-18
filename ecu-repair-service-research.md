# Building and Programming Replacement ECUs for Classic Cars — Research Notes

Research for a service business idea: building and programming replacement ECUs for old cars whose original engine control units have failed and are no longer available.

---

## 1. What does a self-built ECU look like? Does it change per car model?

### Core hardware architecture

A self-built (standalone/aftermarket) ECU is conceptually the same for every engine. It consists of:

- **Microcontroller** — the brain running the engine-management firmware. Speeduino uses an Arduino Mega (ATmega2560); rusEFI uses STM32 ARM microcontrollers; MegaSquirt historically used Motorola/NXP MCUs.
- **Automotive power supply stage** — a rugged 12 V supply section that survives voltage spikes, load dumps, and cranking dips.
- **Sensor input conditioning** — protected inputs for the sensors the ECU reads: crank/cam position (VR or Hall type), MAP/MAF, throttle position, coolant and air temperature, oxygen sensor (narrowband or wideband), battery voltage.
- **Output driver circuitry** — power stages capable of driving fuel injectors (high- or low-impedance), ignition coils or ignition modules, idle-control valves, fuel-pump relays, and fans.
- **Communication interfaces** — USB/serial for tuning, and often CAN bus.
- **Enclosure and connector** — either a generic automotive connector with a custom wiring harness, or an adapter that mates with the original OEM connector.

Mature open-source platforms mean you do not design this from scratch:

- **Speeduino** — open source hardware and firmware; an assembled board capable of sequential injection and ignition for a 4-cylinder engine costs under $200, and plug-compatible versions for specific cars (e.g. the NA Miata) exist for ~$250 ([Tech Obsessed overview](https://techobsessed.net/2020/06/open-source-and-hardware-engine-management-systems-ecus/), [Hacker News discussion](https://news.ycombinator.com/item?id=22465773)).
- **rusEFI** — fully open source (hardware and firmware), active community, STM32-based, with several board designs from DIY to nearly commercial grade ([rusEFI wiki](https://github.com/rusefi/rusefi/wiki/OEM-connectors)).
- **MegaSquirt** — the oldest DIY platform (20+ years); now effectively a proprietary product but very well documented ([Grassroots Motorsports comparison thread](https://grassrootsmotorsports.com/forum/grm/speeduino-and-a-little-rusefi/138775/page1/)).

### What changes between car models

The core electronics are largely universal; what changes per vehicle is the **interface and the configuration**:

| Varies per model | What it means for you |
|---|---|
| **Connector and pinout** | Each OEM ECU has its own connector. Plug-and-play products solve this with an adapter board or model-specific connector so the factory harness plugs straight in — no cutting or splicing (e.g. [AMP's Ford plug-and-play ECUs](https://ampenginemanagement.com/pages/plug-and-play-ecu-ford), [ECUMaster adapters](https://prorace-engineering.co.uk/product/ecu-master-emu-plug-play-adaptors/)). |
| **Crank/cam trigger pattern** | Distributor pickup, VR wheel, Hall sensor, 36-1/60-2 tooth wheels — the firmware must decode the specific pattern. |
| **Injector and ignition hardware** | High- vs low-impedance injectors, single coil + distributor vs wasted-spark vs coil-on-plug — determines which driver stages are needed. |
| **Cylinder count and engine specs** | Board must have enough channels; configuration must match displacement, firing order, etc. |
| **Secondary functions of the OEM ECU** | Old OEM ECUs sometimes also drive the tachometer, AC cut-off, immobilizer, or automatic transmission. A replacement must cover these or they stop working. |

So the practical business answer: **one or two hardware platforms can cover almost all engines, but each car model needs its own adapter/pinout work and its own configuration.** The most successful commercial approach (AMP, ECUMaster, Haltech) is a generic ECU plus a library of model-specific plug-and-play adapters.

Note the two distinct customer situations:
1. **Cars with a failed early EFI ECU** (Bosch L-Jetronic, Motronic, Ford EEC-IV, etc., roughly 1975–1995) — a replacement reuses the existing sensors, injectors, and harness. This is the core of the proposed service.
2. **Older carbureted classics** — an ECU is only relevant as part of a full EFI conversion (adding injectors, sensors, fuel pump), which is a much bigger job.

---

## 2. How do you program such ECUs? What information is needed? Is it public?

### The two layers of "programming"

**Firmware** — the engine-management software itself (injection timing math, trigger decoding, closed-loop control). For Speeduino and rusEFI this is open source and you normally don't modify it, just flash it.

**Calibration/tuning** — the model-specific part, done through tuning software (TunerStudio for Speeduino/MegaSquirt, rusEFI's own tuning console). This is where the real work is:

1. **Static configuration** — engine displacement, cylinder count, firing order, trigger pattern, injector flow rate and dead time, sensor calibration curves (temperature sensors, TPS, MAP range).
2. **Base maps** — the fuel table (volumetric efficiency vs RPM and load) and the ignition advance table (degrees BTDC vs RPM and load), plus enrichment for cold start, acceleration, and warm-up ([Speeduino VE table docs](https://wiki.speeduino.com/en/configuration/VE_table), [Haltech base-table guide](https://support.haltech.com/portal/en/kb/articles/tuning-base-tables), [FuelTech base-map guide](https://www.fueltech.net/blogs/support/make-a-base-map)).
3. **Live tuning** — refining the maps while the engine runs, using a wideband oxygen sensor, ideally on a dynamometer; fuel and ignition maps are adjusted together, since lean mixtures plus advanced timing cause detonation ([Reynlab guide to fuel maps](https://reynlab.com/blog/ecu-tuning-and-remap/complete-guide-to-ecu-fuel-maps-and-their-modification/)).

### What information you need, and its availability

| Information | Publicly available? |
|---|---|
| ECU firmware and tuning tools | **Yes** — fully open source (Speeduino, rusEFI) with extensive wikis and forums. |
| OEM connector pinouts and wiring diagrams | **Mostly yes** — factory service manuals, community forums, the [rusEFI OEM connector wiki](https://github.com/rusefi/rusefi/wiki/OEM-connectors), and free pinout databases like [ecu.design](https://ecu.design/pinout-ecu/). For popular classics this is thoroughly documented; for obscure models you may need to reverse-engineer from a wiring diagram and a donor ECU. |
| Sensor/injector specifications | **Mostly yes** — service manuals, parts catalogs, community measurements. |
| OEM calibration data (the factory's own maps) | **Generally no** — factory maps for pre-OBD cars are not published. In practice this doesn't block you: standalone tuners build maps from scratch using engine specs plus wideband/dyno tuning, and communities share known-good base maps for popular engines. |
| Immobilizer/security keys | Mostly **irrelevant for old cars** — immobilizers only became common in the mid-1990s, which is one reason the classic segment is technically tractable. |

**Bottom line:** everything needed is either public or can be measured/derived; the scarce resource is not secret data but **skill and time** — trigger setup, wiring verification, and safe dyno tuning are where the expertise (and the billable value) lives.

---

## 3. Business opportunity — short estimate

### Demand drivers

- ECUs from the late 1970s–1990s are now failing (aging capacitors, cracked solder joints) and **originals are discontinued**; owners face scarce, expensive, or equally-aged used units ([PistonHeads discussion](https://www.pistonheads.com/gassing/topic.asp?h=0&f=66&t=1675606)).
- The classic car parc is growing: Germany alone has **~923,000 vehicles over 30 years old** (as of January 2026, +4% year over year), and the **European classic car market was ~$9.2 B in 2024, forecast to grow ~11% annually** ([Credence Research](https://www.credenceresearch.com/report/europe-classic-cars-market), [Classic Trader market study](https://www.classic-trader.com/en/magazine/classic-car-market-study-2025)).
- The global automotive ECU **aftermarket** segment is projected around **$5.5 B by 2035**, growing faster than the OEM segment ([Market Research Future](https://www.marketresearchfuture.com/reports/automotive-electronic-control-unit-market-4835)).

### Competition and price points

- **Repair/remanufacture route:** established specialists like [ATC Drivetrain UK](https://atcdrivetrain.co.uk/pages/classic-historic-ecus.html), [EPS Elektronik](https://www.eps-elektronik.com/ecurepair-classic-cars.php), and US shops (Module Experts, Circuit Board Medics) repair original units — typically €150–500 per unit.
- **Replacement route:** plug-and-play standalone ECUs sell for roughly **$250 (Speeduino-based) to $1,500+ (Haltech/ECUMaster class)**; professional setup and dyno tuning adds **$500–1,500 per car** ([R.Spec Tuning pricing](https://rspectune.com/tuning/), [5 Star Tuning cost overview](https://5startuning.com/how-much-does-car-engine-tuning-cost/)). A full replacement job (unit + adapter + install + tune) plausibly bills €1,500–3,500.

### Key constraint in Germany/EU

An ECU swap counts as a **tuning modification under StVZO** and requires individual approval (**Einzelabnahme, § 21 StVZO**) by TÜV/DEKRA plus registration in the vehicle papers; unapproved swaps void registration and insurance ([Sicher-Check overview](https://www.sicher-check.de/en/blogavto73.html), [Route to Germany](https://routetogermany.com/drivingingermany/performance-tuning), [Motor Authority on the German crackdown](https://www.motorauthority.com/news/1027572_germany-cracks-down-on-aftermarket-performance-ecus)). It can also jeopardize **H-Kennzeichen** status, which depends on originality. This makes **repairing the original ECU the lower-friction offering for road cars**, with standalone replacements aimed at cases where repair is impossible — ideally as a documented, TÜV-approvable package, which itself could be a differentiator.

### Verdict

A **viable specialist niche, not a scale business**. Demand is real, growing, and underserved outside the most popular models; customers are willing to pay because the alternative is an undriveable classic. Revenue per job is high (€500–3,500) but volume is inherently limited and each new car model requires upfront engineering (pinout, adapter, base map — reusable across all later customers of that model). A realistic path: start as a one-person/small shop doing repairs plus Speeduino/rusEFI-based plug-and-play replacements for 3–5 popular classic platforms, at roughly **€100k–500k annual revenue potential**, with growth coming from a catalog of proven model-specific solutions and TÜV-approval know-how as the moat.

---

## Sources

- [Tech Obsessed — Open Source Engine Management Systems](https://techobsessed.net/2020/06/open-source-and-hardware-engine-management-systems-ecus/)
- [Hacker News — Speeduino discussion](https://news.ycombinator.com/item?id=22465773)
- [Grassroots Motorsports — Speeduino and rusEFI](https://grassrootsmotorsports.com/forum/grm/speeduino-and-a-little-rusefi/138775/page1/)
- [rusEFI wiki — OEM connectors](https://github.com/rusefi/rusefi/wiki/OEM-connectors)
- [ecu.design — free ECU pinout database](https://ecu.design/pinout-ecu/)
- [AMP Engine Management — Ford plug-and-play ECUs](https://ampenginemanagement.com/pages/plug-and-play-ecu-ford)
- [ECUMaster EMU plug-and-play adapters](https://prorace-engineering.co.uk/product/ecu-master-emu-plug-play-adaptors/)
- [Speeduino manual — VE table](https://wiki.speeduino.com/en/configuration/VE_table)
- [Haltech — Tuning base tables](https://support.haltech.com/portal/en/kb/articles/tuning-base-tables)
- [FuelTech — How to make a base map](https://www.fueltech.net/blogs/support/make-a-base-map)
- [Reynlab — Guide to ECU fuel maps](https://reynlab.com/blog/ecu-tuning-and-remap/complete-guide-to-ecu-fuel-maps-and-their-modification/)
- [ATC Drivetrain UK — Classic & historic ECUs](https://atcdrivetrain.co.uk/pages/classic-historic-ecus.html)
- [EPS Elektronik — ECU repair for classic cars](https://www.eps-elektronik.com/ecurepair-classic-cars.php)
- [PistonHeads — ECU repair or replace discussion](https://www.pistonheads.com/gassing/topic.asp?h=0&f=66&t=1675606)
- [Credence Research — Europe classic cars market](https://www.credenceresearch.com/report/europe-classic-cars-market)
- [Classic Trader — Classic car market study 2025](https://www.classic-trader.com/en/magazine/classic-car-market-study-2025)
- [Market Research Future — Automotive ECU market](https://www.marketresearchfuture.com/reports/automotive-electronic-control-unit-market-4835)
- [R.Spec Tuning — Pricing](https://rspectune.com/tuning/)
- [5 Star Tuning — Engine tuning cost](https://5startuning.com/how-much-does-car-engine-tuning-cost/)
- [Sicher-Check — Car tuning legality in Germany](https://www.sicher-check.de/en/blogavto73.html)
- [Route to Germany — Performance tuning regulations](https://routetogermany.com/drivingingermany/performance-tuning)
- [Motor Authority — Germany cracks down on aftermarket ECUs](https://www.motorauthority.com/news/1027572_germany-cracks-down-on-aftermarket-performance-ecus)
