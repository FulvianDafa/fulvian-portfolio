# Fulvian Portfolio: Design System & Direction

## Design Read

Reading this as: Personal portfolio of a software engineer focused on web development and QA engineering, for hiring managers, engineering leads, and clients, in a sculptural multi-edition editorial design language, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`.

- **Dial**: `ENERGY 3 / RHYTHM 3 / MOTION 2`
- **Identity Motif**: Numbered archival specification ledger (`01` to `06`) paired with edition-specific architectural plates (Editorial Arch, Stark Precision Blueprint, and Camp Nou 1-2-1 Tactical Pitch).

## Four Curated Editions

Each edition stays within 2 to 3 core colors plus 1 deliberate accent, verified against WCAG AA (4.5:1 normal text, 3.0:1 large text and non-text UI boundaries).

1. **Editorial Dark (`default`)**
   - Base: Charcoal ink `#101210` and surface `#171a16`
   - Muted text: `#a7aea0` (8.25:1 on base)
   - Accent: Botanical electric lime `#c7f36b` (14.75:1 on base; `#18200c` on lime at 13.16:1)
   - Voice: High-contrast grotesk display paired with italic editorial serif second lines.

2. **Archival Light (`light`)**
   - Base: Warm archival paper `#f6f4ed` and card `#ffffff`
   - Muted text: `#555d4e` (6.23:1 on paper)
   - Accent: Deep botanical moss `#275816` (7.65:1 on paper; `#f7faf3` on moss at 7.65:1)
   - Voice: Print-inspired technical monograph on warm paper.

3. **Iron Man (`ironman`)**
   - Base: Brushed obsidian `#110b0c` and dark alloy `#191012`
   - Secondary structural tone: Stark crimson `#6e151b` (reserved for top datum hairline and closing contact band)
   - Muted text: `#c7b5b0` (9.90:1 on base)
   - Accent: Brushed titanium gold `#f0c25b` (11.67:1 on base; `#200a0b` on gold at 11.33:1), with ice cyan `#7ce8ff` confined strictly inside the SVG Arc Reactor schematic focal point.
   - Voice: DIN-inspired industrial typography (`Bahnschrift`) and open aerospace blueprint drafting (single-layer hairlines, zero nested boxes).

4. **FC Barcelona (`barcelona`)**
   - Base: Midnight Blau `#0a1122` and surface `#101a33`
   - Secondary structural tones: Heritage Blau `#143b7d` and Grana `#8c113b` (confined to the 3px top stadium ribbon, tactical pitch markers, and closing band)
   - Muted text: `#aab8d6` (9.44:1 on base)
   - Accent: Crest champagne gold `#edc132` (11.00:1 on base; `#101524` on gold at 10.63:1)
   - Voice: Athletic display headlines paired with heritage italic serif accents, frameless 1-2-1 Cruyff Diamond pitch diagram, and integrated *Cant del Barça* audio control that stays silent until Play is pressed.

## Editions as Separate Experiences

`default` and `light` share the professional page and are the versions to send to recruiters. On the home page, `ironman` and `barcelona` are separate apps in `editions/`, each with its own layout, cards, interactions, CSS, and font. They download only when chosen, and read the same facts from `lib/portfolio/`. Case study pages stay on the shared layout with the edition palette described above.

- **Iron Man** (`editions/ironman/`): hot-rod red, gold, and ice in Saira. A WebGL point-cloud reactor separates into four layers on scroll, one per focus area. Projects sit on armor plates, and a small lab runs a simplified version of the healing algorithm.
- **Barcelona** (`editions/barcelona/`): shirt stripes, grass green, and ticket yellow in Archivo. Skills form a line-up that changes shape, projects are match tickets, research results fill 104 seats, roles are player cards, and a penalty game is there for fun. Play opens the club's official anthem video from YouTube in a small player, and the hero stripes bounce until it is stopped.
- **Choosing a theme**: the professional header holds navigation only. Every theme is listed in the footer and in the mobile menu; the two editions keep a switcher in their own header so visitors can always leave. The choice is saved in the browser.
- **Limits**: no endless animation (the reactor draws only when something changes), full reduced-motion layouts, keyboard access to every control, and a visible fan-made notice.

## Written Rationale (R-31 & Purpose-Gate Decisions)

- **Color & Gradients (R-01)**: Solid matte surfaces keep long-form case studies legible; subtle gradients appear only inside the Hero architectural plate and the closing Contact band in Iron Man and Barcelona editions to separate the closing call-to-action from the body.
- **Icons (R-04)**: Decorative section and bullet icons are omitted so numerals and typography carry hierarchy; functional icons appear only on interactive audio controls, theme trigger, mobile menu button, directional primary CTA, and external-site indicators.
- **Typography (R-06)**: Pairing tight grotesk/industrial display headings (`Segoe UI Variable Display` / `Bahnschrift`) with italic serif contrast lines (`Iowan Old Style` / `Palatino Linotype` / `Georgia`) gives editorial character without external font blocking; monospace is restricted to short index codes and quantitative metrics (`tabular-nums`).
- **Backgrounds (R-07)**: Page backgrounds stay solid matte without decorative graph-paper grids; subtle drafting lines appear only inside the abstract project concept diagrams to frame node relationships.
- **Button Arrows (R-08)**: Downward arrow appears only on the primary Hero CTA to signal scrolling to the case studies, and `↗` appears exclusively on external outbound links (`GitHub` and `sapiberkahamanah.com`) to indicate opening a new tab.
- **Glassmorphism (R-10)**: Backdrop blur is applied solely to the sticky `.site-header` so scrolling content softens cleanly beneath navigation.
- **Shadows & Glow (R-12, R-13)**: Cards sit flat on the ground plane; shadow is reserved for the floating theme popover and mobile navigation dialog to mark overlay elevation, and subtle glow is confined solely to the SVG Arc Reactor core in Iron Man edition.
- **Section Rhythm & Hierarchy (R-05, R-14)**: Every section uses a distinct layout tailored to its content: sculptural Hero masthead, sticky-left + numbered-row Focus list, flagship wide row + catalogue Selected Work, 2-column tabbed Research band, 3-column CV ledger Experience, horizontal specification table Skills, and high-contrast Contact band.
- **Headings**: Section titles and taglines state a fact about the work (role, tool, project, or count) instead of a slogan.
- **Text Size**: Readable copy, labels, and metadata are at least `12px`; only text inside the abstract concept diagrams drops to `11px`.
- **Mobile Hero**: Below `680px` the focus summary is hidden because the full Focus section follows directly, and the portrait plate is hidden until a real photo is set.
- **Navigation Links**: Internal links use plain `<a>` elements. `next/link` in `vinext 1.0.0-beta.5` throws in the production bundle and blocks navigation.
- **Motion (R-19)**: Scroll reveals run once below the fold (`520ms`), the Iron Man Arc Reactor executes a single `1.8s` calibration lock on mount (no endless loops), `TypedDescriptor` provides an explicit pause button, and the Barcelona equalizer animates only during active audio playback beside its Pause button.
