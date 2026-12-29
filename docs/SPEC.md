# Final Fantasy V · Wind Drake 100% Guide — Architecture & Visual Specification

## 1. Visual Identity & Authentic FF V Menu Aesthetic
- **Theme Concept:** **Wind Drake & Four-Crystal Job Matrix** — honoring FF V's emerald Wind Drake skies, the Four Shattered Crystals (Wind, Water, Fire, Earth), and classic SNES/PR command panels framed in Wind-Crystal emerald & crystal-shard gold.
- **Dark Theme (`Wind Drake Night` — Default):**
  - Canvas `#071a1c` (deep pine-teal abyss), Window Surface `#0c2629` / `#123338`, Header Gradient `#0f4c46 → #082d2d`, Wind-Crystal Emerald `#34d399`, Crystal-Shard Amber `#fbbf24`, Rift Crimson PONR Alert `#f43f5e`, Ink `#f0fdf9` / `#bde5dc` (WCAG AA `≥4.5:1`).
- **Light Theme (`Tycoon Meadow`):**
  - Canvas `#f4faf7` (warm sage-ivory), Window Surface `#ffffff` / `#e8f4ee`, Viridian Header `#0f5149 → #0a3833`, Burnished Amber `#92590c`, Forest-Slate Ink `#0e2421` / `#2f4f4a`, Crimson Alert `#be123c` (WCAG AA `≥4.5:1`).
- **Typography:** Self-hosted `latin`-only `@fontsource/cinzel`, `@fontsource/inter`, `@fontsource/jetbrains-mono` (zero `latin-ext`).
- **Zero Inline Styles:** Strict CSP `style-src 'self'` with **0** `style=` or `.style.` anywhere in `src/` or `index.html`.

## 2. Bespoke Verified Custom Inline SVGs (3)
1. **`WindDrakeCrest.tsx`** — Wind Drake wings framing a 4-facet Crystal Prism (sanitized `useId()` `<defs>`).
2. **`ThreeWorldsRouteSchematic.tsx`** (`<svg role="group">`) — Verified 24-stop 3-World + Interdimensional Rift PONR Schematic (World 1 → Karnak 10-Min Escape [PONR #1] → W1→W2 Meteor [PONR #2] → World 2 → Barrier Tower → Castle Exdeath 11F Empty Chest + Genji Helm [PONR #3] → World 3 → Fork Tower [PONR #4] → Interdimensional Rift [Omega, Shinryu, Genji Shield & Armor, Final Boss]).
3. **`CrystalJobMatrixSchematic.tsx`** (`<svg role="group">`) — Interactive 22-Job Crystal Unlock & Freelancer/Mime Mastery Inheritance Matrix (Freelancer + Wind [6] + Water [5] + Fire [5] + Earth [4] + Mime [1], showing exact ABP totals summing to `12,813 ABP` for `Management Laborer`).

## 3. Navigation & 7 Companion Views (`ActiveView` — Full Gate 0 GameFAQs Parity)
1. `drakehub` — **Wind Drake Hub** (overall True 100% progress, Next PONR Cutoff card, Playstyle selector, Resume Focus Mode CTA, `ThreeWorldsRouteSchematic`, 4-Genji & 8-Piano & 12-Sealed-Weapons Watch, Edition toggle).
2. `walkthrough` — **Walkthrough** (24 chronological stops across World 1, World 2, World 3 & Interdimensional Rift; Focus Mode + Wake Lock; inline Boss Quick-Cards incl. Karnak Iron Claw, all 4 Genji Gilgamesh fights, Omega & Shinryu; inline Shops; inline Pickups; live `evaluateGate`-guarded `PreCutoffGateCard` on both `"Complete Step & Advance"` and header `"Mark Stop Complete"`; passive `"Preview Next"`).
3. `chests` — **Chests, Items & 12 Weapons** (All **215** Canonical Treasure Chests [`90` permanently missable] + **56** Hidden Items [`16` permanently missable] with Steam `225/226/227` vs SNES `252` reconciliation note; **All 4 Tablets & 12 Sealed Weapons** tracker; **Chicken Knife vs. Brave Blade** PR v1.0.7 comparison; **All 8 Pianos** tracker; lazy-loaded `itemsEncyclopedia.ts` with `Battle-Usable` Rod/Weapon filter & 100% bidirectional drops/steals!).
4. `jobs` — **22 Jobs & ABP Abilities** (All **22 PR Jobs** with complete **ABP level-by-level Command & Passive tables** [Dragoon `Jump = 10 ABP` → `560 ABP`], exact stat modifiers, equippable gear, `CrystalJobMatrixSchematic`, **Freelancer & Mime Mastery Inheritance Matrix**, and tabbed **Sub-Ability Reference** covering **Chemist `Mix`**, **Geomancer `Gaia`**, **Ranger `Animals`**, **Dancer `Dance`**, **Spellblade**, and **4 GBA Advance Bonus Jobs** cleanly tagged `gba-advance-only`!).
5. `magic` — **Magic, Blue & Shops** (All **18** White, **18** Black, **18** Time, **15** Summons [flagging missable `Shiva`, `Catoblepas`, `Carbuncle`], **30** Blue Magic [with earliest + fallback W3/Rift monster sources & Control/Reflect tags], **8** Bard `Sing` Songs [flagging W1-only `Romeo's Ballad` & `Alluring Air`], and **All PR Town Shops** across W1/W2/W3 incl. Phantom/Mirage Village hidden shops!).
6. `bestiary` — **Bestiary** (Lazy-loaded **302/302** Pixel Remaster entries `#001–#302` [`228` normal + `74` bosses incl. `#299` Omega, `#300` Shinryu, all 6 Gilgamesh entries], one-run missable filters by World 1 / World 2 / World 3, **4 Gilgamesh Genji Steals** quick panel, rare spawns [`Stingray`, `Mover` 199 ABP, `Skull Eater`, `Prototype`], and PR shared-bestiary persistence note).
7. `achievements` — **Trophies & Editions** (All **39** PS4/Steam Trophies [`1P/4G/12S/22B = 1,350 pts`] vs. **38** Xbox [`1,000G`] toggle, `Management Laborer` one-character 22-job mastery warning, `Piano Maestro` Tule W3 myth correction, and PR vs. GBA Advance Sealed Temple / Cloister of the Dead / Omega Mk.II / Neo Shinryu / Enuo deltas).

## 4. Hardened Core & Cold-Load Hygiene (Inherited from Post-Remediation FFIV-Guide)
- `VITE_GUIDE_SLUG=ff5`, `STORAGE_KEY = 'ff5Guide.state.v2'`, `THEME_MIRROR_KEY = 'ff5-guide-theme'`, companion key `'ff-guides:companion:ff5'`.
- Single production `evaluateGate` & `PLAYSTYLE_META` in `src/data/progressIds.ts` (zero duplicate in `companionStorage.ts`).
- Cold-load preloads ONLY `index.js` + `vendor.js` + `index.css` (`0 B` `firebase`, `0 B` `encyclopedia-bestiary`, `0 B` `encyclopedia-items`, `0` `latin-ext`).
- `prefers-reduced-motion` support (`src/lib/scroll.ts`), explicit `aria-label` on all responsive header buttons, `SpoilerText` `textId` decoupled from `CheckBoxRow` `aria-labelledby`, keyboard-focusable horizontal scroll tables, and `React.memo` list cards with `Intl.NumberFormat`.
