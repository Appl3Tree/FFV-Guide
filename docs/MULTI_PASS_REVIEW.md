# Final Fantasy V · Wind Drake 100% Guide — 6-Pass Multi-Review & Remediation Log

> **Status:** ALL 6 Independent Review Passes Completed & Remediated — **0 Critical, 0 High, 0 Medium unresolved findings**.
> **Reviewers:** Pass 1/5 Integration & Performance (`FF5IntegrationReview`), Pass 2/6 Visual Design, SVG & Accessibility (`FF5DesignAccessReview`), Pass 3 Completionist & Fact-Checking (`FF5CompletionistReview`), Pass 4 Defensive Application Security (`FF5SecurityReview`).

---

## Pass Summary Matrix

| Pass | Scope | Reviewer | Findings Identified | Remediated | Remaining (C/H/M) |
|---|---|---|---|---|---|
| **Pass 1** | State, Storage, Sync Engine, Navigation & Gate Integration | `FF5IntegrationReview` | 15 (7 Walkthrough/Gate, 7 Nav/Progress/Pref, 1 Sync) | 15 / 15 | **0** |
| **Pass 2** | Visual Design, SVG Schematics & Component Ergonomics | `FF5DesignAccessReview` | 5 (Blue Magic filter, Hub Genji card, Job mastery separation, 2 SVG layout/label fixes) | 5 / 5 | **0** |
| **Pass 3** | Completionist Ground Truth, Route Playability & Spoiler Hygiene | `FF5CompletionistReview` | 12 (1 P0, 7 P1, 4 P2 — spanning route, bosses, items, magic, spoilers) | 12 / 12 | **0** |
| **Pass 4** | Defensive Security (CSP, Firestore Rules, Auth/Sync, Secrets) | `FF5SecurityReview` | 2 actionable (1 Medium write-lock race, 1 Low `.gitignore`/`loadEnv`) + 1 Info (GH Pages `frame-ancestors`) | 2 / 2 (+ 1 Info documented) | **0** |
| **Pass 5** | Cold-Load Hygiene & Runtime Rendering Performance | `FF5IntegrationReview` | 3 (Signed-out Firebase boot, Walkthrough `<details>` Bestiary lazy mount, Bestiary initial render cap) | 3 / 3 | **0** |
| **Pass 6** | WCAG AA Contrast (≥ 4.5:1 text / ≥ 3:1 non-text) & Keyboard A11y | `FF5DesignAccessReview` | 4 multi-part findings (checkbox/file/summary/input contrast, modal/sidebar scroll bounds, `scroll-mt`, `Ctrl+K` stack & SVG focus restore) | 4 / 4 | **0** |

---

## Detailed Remediation Ledger

### Pass 4 — Security & Cloud Sync Hardening
1. **[Medium → Resolved] Session-Scoped Single-Flight Write Lock (`src/lib/syncEngine.ts`, `src/hooks/useGuideProgress.ts`, `tests/syncEngine.test.ts`):**
   - Added `activeWriteOwnerRef` (`{ uid, gen }`) and extracted `runSessionScopedWrite` in `src/lib/syncEngine.ts`.
   - Coalescing (`writePendingRef.current = true`) occurs ONLY when the active in-flight write belongs to the exact same `(uid, gen)`.
   - When a stale `(uid, gen)` write is in flight, the new session awaits its settlement ignoring errors, re-validates session state, and launches a fresh drain.
   - `finally` clears `writeInFlightRef`, `activeWritePromiseRef`, and `activeWriteOwnerRef` ONLY when `activeWritePromiseRef.current === slot.promise`.
   - `onAuthStateChanged` resets `writePendingRef.current = false`.
   - Covered by new unit test in `tests/syncEngine.test.ts`.
2. **[Low → Resolved] `.env.*` Gitignore & Scoped `loadEnv` (`.gitignore`, `vite.config.ts`):**
   - Replaced `.env.local` / `.env.*.local` with `.env.*` + `!.env.example` (keeping `.env` ignored).
   - Narrowed `loadEnv(mode, process.cwd(), 'VITE_')` in `vite.config.ts`.
3. **[Informational — Documented] Meta CSP `frame-ancestors` on GitHub Pages:**
   - Static GitHub Pages cannot emit HTTP `frame-ancestors` / `X-Frame-Options` headers; documented as platform constraint (mitigable via reverse proxy/CDN if framing protection is required).

### Pass 1 & Pass 5 — State Integrity, Navigation & Performance
4. **[P2 → Resolved] Stale Cloud-Preference Overwrite Guard (`src/hooks/useGuideProgress.ts`, `src/lib/syncEngine.ts`, `tests/syncEngine.test.ts`):**
   - Added `shouldPushLocalPreferences(wasDirty, hasUidRecord, localUpdatedAt, cloudUpdatedAt)` so an unchanged stale local UID cache (`localNow.updatedAt <= cloudState.updatedAt && !wasDirty`) adopts newer cloud preferences rather than overwriting them.
5. **[P1 → Resolved] Freelancer (`job-freelancer`) Auto-Mastery Sync (`src/hooks/useGuideProgress.ts`, `tests/syncEngine.test.ts`):**
   - Added `applyFreelancerAutoSync` invoked from `toggleChecked` and `setManyChecked`: checking all 21 leveled `job-*` IDs automatically checks `job-freelancer` (`22/22 Jobs`, `12,813/12,813 ABP`), and unchecking any leveled job clears `job-freelancer`.
6. **[P1 → Resolved] Hub `4 Gilgamesh Genji Steals` Binding (`src/components/views/DrakeHubView.tsx`, `src/components/views/BestiaryView.tsx`):**
   - Rebound `genjiDone` from Bestiary boss IDs (`bestiary-262/272/295/298`) to the 4 canonical `genji-steal` pickup IDs (`pickup-genji-gloves`, `pickup-11f-empty-chest-genji-helm`, `pickup-genji-shield`, `pickup-genji-armor`), and added live `"Mark Stolen"` toggles to the Bestiary `#genji-steals` banner.
7. **[P2 → Resolved] Sub-Ability & GBA Job Search-to-View Anchor Parity (`src/components/views/JobsAndAbilitiesView.tsx`):**
   - Aligned all `highlightId` handlers with `src/lib/search.ts` (`sub-ability-mix`, `sub-ability-gaia`, `sub-ability-animals`, `sub-ability-dance`, `sub-ability-spellblade`, `gba-bonus-jobs`) while retaining legacy aliases.
8. **[P2 → Resolved] Walkthrough Job Unlock Milestone vs. Mastery Separation (`src/components/views/WalkthroughView.tsx`):**
   - Converted `"Crystal Jobs Unlocked"` inline panels from `job.checkId` mastery checkboxes into milestone info cards displaying mastery badges and `"Inspect ABP Table →"` buttons (`onNavigate('jobs', job.id)`).
9. **[P2 → Resolved] Canonical Piano IDs (`src/data/walkthrough.ts`, `src/data/progressIds.ts`):**
   - Eliminated duplicate piano pickup IDs (`pickup-tule-piano-1`, `pickup-regole-piano-6`, `pickup-moore-piano-7`, `pickup-phantom-piano-8`) and unified all 8 Walkthrough piano steps (`piano-1-tule` .. `piano-8-phantom-village`) onto `PIANOS` canonical IDs, filtering `PIANO_ID_SET` out of `ALL_PICKUP_IDS` in `progressIds.ts` for zero duplicate keys.
10. **[P1/P2 → Resolved] Blue Magic `missableOnly` Reset & Nonce-Guarded Jumps (`src/components/views/MagicAndShopsView.tsx`, `src/components/views/ChestsAndCollectiblesView.tsx`):**
    - Cleared `missableOnly` on manual and programmatic switches to `activeTab === 'blue'` (plus defensive `activeTab !== 'blue'` guard in `baseFilteredSpells`).
    - Guarded highlight effects in both `MagicAndShopsView` and `ChestsAndCollectiblesView` with `lastConsumedNonceRef` (removing `spoilerSafe` from `MagicAndShopsView`'s jump deps and cancelling pending async item highlights on manual tab clicks in `ChestsAndCollectiblesView`).
11. **[P2/P3 → Resolved] Cold-Load Firebase Deferral, Lazy `<details>` Bestiary & Bounded Bestiary Render (`useGuideProgress.ts`, `WalkthroughView.tsx`, `BestiaryView.tsx`):**
    - Deferred `loadFirebaseClients()` on first-time signed-out visits via `ff5Guide.cloudSessionHint.v1` (restoring returning sessions automatically and booting on demand upon sign-in).
    - Mounted Walkthrough Bestiary `<details>` bodies only when opened (`openBestiarySteps` via `onToggle`).
    - Bounded initial Bestiary rendering to `60` entries (`BESTIARY_PAGE_SIZE`) with `"Show 60 More"` / `"Show All"` controls and world-scoped jump mounting so jumping to `#299` never mounts all 302 cards.

### Pass 3 — Completionist Route, Factual Corrections & Zero Spoiler Leaks
12. **[P0 → Resolved] Missing `Adventurous Wayfarer` Locations (`walkthrough.ts`, `achievementsAndEditions.ts`):**
    - Added permanent-missable `pickup-w2-chocobo-forest` in Step 14 (required in `gate-world2-merge-ponr`) and `pickup-w3-unknown-cave-clio` in Step 20 (crescent sea south of Karnak via Submarine); updated `ach-adventurous-wayfarer.howToUnlock`.
13. **[P1 → Resolved] Exact Route, Cutoffs & Triggers (`walkthrough.ts`, `chestsAndCollectibles.ts`, `bestiary.ts`, `bestiaryMeta.ts`, `scripts/audit-missables.mjs`):**
    - **Stop 4:** Added live permanent PONR gate `gate-north-mountain-forza-ponr` (`bestiary-233`).
    - **Stop 5:** Moved `#027 Ricard Mage` enforcement to its last chance at Stop 20 (`gate-fork-tower-ponr`), keeping early recommendation in Stop 5; fixed `Maiden's Kiss` floor to `5F`; corrected `Shiva` (immune to Silence) & `Garula` (immune to Sleep; Silence before Toad!).
    - **Stop 6:** Clarified 1-item-total Karnak Fire Sale; moved perimeter-wall hidden `Flame Rod` barrel to post-escape; mandated a separate regular `#041 Sergeant` encounter before the exit `#238 Iron Claw` transformation; corrected timer-expiry vs. escape gate wording.
    - **Stop 7:** Restored explicit Mid → Cid (Karnak Pub 2F) → Fire-Powered Ship cabin rest → Cid repair sequence before sailing; documented Lix Bartz-present discount & free Inn cutscene.
    - **Stop 8:** Renamed `Sol Cannon` → `Soul Cannon` (`22,500 HP`, Lv.50 Launchers vulnerable to `Level 5 Death`); added inline floor-by-floor Ronka Ruins 12-chest route (4F 5-chest pitfall room + 5F hidden bridge).
    - **Stop 10:** Marked `#254 Abductor` `isMissable: true` across `bestiary.ts` & `bestiaryMeta.ts` (`81` missable Bestiary), warned not to lose the solo Tent battle, and added `'bestiary-254'` to `gate-big-bridge-ponr`.
    - **Stop 14/15/16:** Corrected Great Forest of Moore fire trigger (single Area 3 save circle; `#8 Elixir` & `#9 Morning Star` past it; fire triggers walking west past `Morning Star`; `Aegis Shield` spawns AFTER fire starts — walk north between flames before Moogle hole); removed false `"World 3 Overworld"` from `#115`/`#116`; added `#121 Imp` to Step 16 `linkedBestiaryNos` & Step 15 prose; corrected `Catoblepas` (`Poison, Stop` — immune to Sleep/Darkness; `Demon Eye` counter) & `Carbuncle` (northern skull tile → orb; 1-turn Cura/Heal phase for Bio/Break/Death Claw).
    - **Stop 17/18:** Moved Hidden Item #41 (`Cottage`) from Moore sheds to **Surgate Castle's storage-room crate (World 3)**; split combined gate into `gate-world3-tycoon-ponr` (Stop 17, before Ghido's Cave) and `gate-world3-library-ponr` (Stop 18, before Pyramid Tablet #1); noted `#153 Sekhmet` despawns permanently after 1 kill (`Return` to farm `Thief's Gloves`).
    - **Stop 18/19/20:** Added **Regole W3 Armor-Shop hidden-passage free 4th Ribbon**, **Istory Falls top-of-waterfall `Magic Lamp`**, **Sunken Walse 7-minute breath timer + 5F oxygen chest**, **Fork Tower Black/White Right-first + 10-second Flare timer**, `Bahamut` (`Nullifies: Earth`, Stoppable), `Sunken Tower Mimic` (`47,714 HP`), `Minotaur` (`None` status vulns), `Gilgamesh #2/#3` (immune to Sleep).
    - **Stop 21–24:** Added Phoenix Tower desert surface `#184-#186` note and `20k gil` pot; fixed Rift Forest (`4`) / Cave (`2`) chest split; fixed Necrophobe/Barriers/Gilgamesh #6 to **Area 4**; removed recoverable superbosses (`#299`, `#300`, `loc-void-final-floor`) from `gate-final-battle-ponr` (keeping ONLY irreversible Genji Shield/Armor steals); documented PR starred Clear Data behavior accurately.
14. **[P2 → Resolved] Magic, Jobs & Items Encyclopedia Fixes (`magicAndShops.ts`, `itemsEncyclopedia.ts`, `jobsAndAbilities.ts`):**
    - Fixed `Archeosaur (#146)`, `Death Claw (#217)`, `Flame Thrower (#245)` (confirmed `Parthenope #188`).
    - Fixed `"Knive"` → `"Knife"` on all 12 knives; added 7 missing PR Key Items (`Guardian Branch`, `Sealed Tome`, `Whisperweed`, `Memento`, `Pendant`, `Galuf's Bangle`, `Magic Lamp` → `230` PR items).
    - Harmonized Chemist Lv. 2 `Mix` prose (`55 verified` matching `MIX_RECIPES`); reconciled Steam chest counter explanation (`+12` Moore + PR v1.0.7 Lone Wolf fix).
15. **[P1 → Resolved] Zero Spoiler Leaks (`spoilerSafe === true`) (`walkthrough.ts`, `bestiary.ts`, `bestiaryMeta.ts`, `itemsEncyclopedia.ts`, `jobsAndAbilities.ts`, `magicAndShops.ts`, `chestsAndCollectibles.ts`, `search.ts`, `WalkthroughView.tsx`, `BestiaryView.tsx`, `ChestsAndCollectiblesView.tsx`, `audit-search.mjs`):**
    - Redacted Act 2 `actTitle` (`Act 2 · World 2` vs. `spoilerActTitle`), `"Galuf's World"`, raw `"Rift"`, `"Omega Badge"` (`ItemEncyclopediaEntry.spoilerName` & `BestiaryDrop.spoilerItem`), `"Halicarnassus"` (`#293`), and `"Necrophobe"` (`#296`).
    - Expanded `scripts/audit-search.mjs` to enforce all **14** protected spoiler queries permanently.

### Pass 2 & Pass 6 — SVG Schematics, WCAG AA Contrast & Keyboard Accessibility
16. **[P1/P2 → Resolved] SVG Precision (`CrystalJobMatrixSchematic.tsx`, `ThreeWorldsRouteSchematic.tsx`):**
    - Eliminated baseline collision (`y + 21`) and both right-border overflows (`y + 57` & `y + 60`) in `CrystalJobMatrixSchematic.tsx`; widened progress bar track cleanly to `510` (`x=432..942`).
    - Disambiguated Steps `#22`, `#23`, and `#24` in `ThreeWorldsRouteSchematic.tsx` (`Dim. Desert/Cave` / `Rift: Cave/Omega`, `Dim. Tower/Castle` / `Rift: Tower/Castle`, `Final Floor`) and stripped `[...]` square-bracket suffixes globally.
17. **[P1/P2 → Resolved] WCAG AA ≥ 3:1 Non-Text Contrast, Scroll Bounds & Modal Focus (`CheckBoxRow.tsx`, `BackupModal.tsx`, `AuthSyncModal.tsx`, `App.tsx`, `useModalDialog.ts`, `index.css`):**
    - `CheckBoxRow.tsx`: `peer-focus-visible:ring-teal-900 dark:peer-focus-visible:ring-amber-300` (`9.0:1` light / `10.2:1` dark).
    - `BackupModal.tsx`: Added high-contrast `focus-within:outline` ring on the `<label>` wrapping `<input type="file" className="sr-only" />`.
    - `src/index.css`: Added `.ff5-details > summary:focus-visible { outline-offset: -2px; }` (unclipped inside `overflow: hidden`), darkened light-mode `--border-input` to `#5c8276` (`4.19:1` on `#ffffff`), and unified `.ff5-input:focus` on `var(--focus-ring)`.
    - `AuthSyncModal.tsx` & `App.tsx`: Bounded `AuthSyncModal` with `max-h-[86vh] overflow-y-auto`, bounded desktop sticky sidebar with `max-h-[calc(100vh-5.5rem)] overflow-y-auto`, added responsive `scroll-mt-36 sm:scroll-mt-24` on `#main-content` and `scroll-mt-32 sm:scroll-mt-24` on jump targets, and guarded `Ctrl+K`/`Cmd+K` against opening behind `SyncConflictModal` or stacking behind open sibling modals.
    - `useModalDialog.ts`: Restores focus cleanly to BOTH `HTMLElement` and `SVGElement` triggers (`'focus' in el && typeof el.focus === 'function'`).

---

## T3-05 Multi-Pass Review & Remediation Log (Isolated GBA Advance Bonus Postgame Guide)

Independent reviews conducted by `reviewer` (`Passes 1–3, 5–6`) and `security-reviewer` (`Pass 4`) after implementing `T3-05`. Every Critical, High, Medium, and Low finding was resolved and re-verified.

| Severity | Pass | Location | Finding & Remediation | Status |
|---|---|---|---|---|
| **Critical** | Pass 1 & 4 (Typecheck / Runtime) | `src/lib/gbaBonusStorage.ts`, `src/components/views/GbaBonusView.tsx` | `saveGbaBonusChecked` returned `void` while `GbaBonusView.toggleBonusMilestone` passed its return value to `setBonusChecked(saved)`. Updated `saveGbaBonusChecked` to return sanitized `Record<string, boolean>` on every exit path and added unit-test assertions + interactive browser click/reload verification. | **RESOLVED** |
| **High** | Pass 4 (Spoiler Safety) | `src/data/achievementsAndEditions.ts:115`, `src/components/views/AchievementsView.tsx:343`, `scripts/audit-search.mjs` | `ach-whole-new-realm` rendered `"Arrived in Galuf's world."` unredacted when `spoilerSafe === true`. Added `spoilerDescription?: string` to `AchievementEntry`, set safe `description: 'Arrived in World 2.'`, rendered via `resolveSpoilerText`, and added raw `ACHIEVEMENTS` safe-prose scanning in `audit-search.mjs`. | **RESOLVED** |
| **Medium** | Pass 1 & 4 (Cross-Tab Sync) | `src/components/views/GbaBonusView.tsx`, `src/lib/gbaBonusStorage.ts` | `{ ...latest, ...bonusChecked }` union-merge could resurrect a milestone unchecked/reset in a sibling tab. Exported `readGbaBonusStorageState(uid)` returning `{ readable, checked }` and tracked `bonusCheckedRef` so toggling uses authoritative storage when readable (and memory only when storage is blocked). | **RESOLVED** |
| **Medium** | Pass 1 & 4 (Search Spoiler Subtitle) | `src/types/guide.ts`, `src/lib/search.ts`, `src/components/ui/CommandPalette.tsx`, `scripts/audit-search.mjs`, `tests/gbaBonus.test.ts` | `spoilerSubtitle` in `gbaBonusMeta.ts` was dropped by `search.ts` and `CommandPalette`. Wired `spoilerSubtitle?: string` end-to-end through `SearchDocument`, `getIndexed()`, and `CommandPalette` (`resolveSpoilerText`) and asserted via live `searchGuide()`. | **RESOLVED** |
| **Medium** | Pass 4 (Sanitizer & Audit Coverage) | `src/lib/search.ts`, `scripts/audit-search.mjs` | `PROTECTED_SPOILER_PATTERNS` omitted `/\bGaluf\s+dies\b/gi`, used straight-only apostrophe on `Exdeath`, and `searchGuide` didn't normalize curly apostrophes `’`. Added `Galuf dies`, curly-apostrophe normalization in `getIndexed`/`searchGuide`, and expanded `audit-search.mjs` secret-query checks (`Galuf’s World`, `Galuf dies`, `Gogo`). | **RESOLVED** |
| **Low** | Pass 2, 4 & 6 (Polish & Guardrails) | `src/data/achievementsAndEditions.ts:535`, `scripts/audit-data.mjs`, `src/components/views/GbaBonusView.tsx:847`, `src/index.css:648` | Aligned `delta-sealed-temple` count (`13` → `20` bonus weapons, armor, and accessories); added `gbaBonusMeta.ts` & `CommandPalette.tsx` to `audit-data.mjs` cold-load import guard; fixed double `##` bestiary prefix (`#323`) and added `.ff5-window-header .recovery-gba` light-mode WCAG AA contrast override (`#e9d5ff`). | **RESOLVED** |
