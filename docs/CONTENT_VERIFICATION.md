# Final Fantasy V · Wind Drake 100% Guide — Gate 0 Content Verification Dossier

> **Primary Edition:** *Final Fantasy V Pixel Remaster* (Steam / PS4 / Switch / Xbox Series X|S / Mobile — 22 Jobs, 302 Bestiary entries, 215 Canonical Chests, 56 Hidden Items, 39 Steam/PS4 Trophies [38 Xbox = 1,000G]).
> **Secondary Delta Reference:** *Final Fantasy V Advance* (GBA / delisted 2013 Mobile & Steam — 26 Jobs, 323 Bestiary entries, Sealed Temple, Cloister of the Dead, 4 Bonus Jobs, Omega Mk.II, Neo Shinryu, Enuo).

---

## 1. Gate 0 — GameFAQs Top-Guide TOC Parity Matrix

Cross-audited against the actual Tables of Contents of the top Pixel Remaster & 100% Mechanical Reference GameFAQs guides plus JP/EN PR datamines:

| Gate 0 Section | `mynockx` (PR Native, GameFAQs #79709) | `Djibriel` (100% Mechanical Ref, #61876) | Implemented in `FFV-Guide` |
|---|---|---|---|
| **3-World + Rift Chronological Walkthrough** | Ch. 2 (W1, 35 subchapters), Ch. 3 (W2, 20), Ch. 4 (W3 + Final Floor, 20) | Ch. 4.0 (4.1.1–4.57+) | `src/data/walkthrough.ts` — 24 stops across W1/W2/W3/Final Domain with **15** live permanent PONR `PreCutoffGate`s, boss cards, inline shops & canonical pickups (incl. W2 Chocobo Forest, W3 Mr. Clio Unknown Cave, Regole 4th Ribbon & Istory Falls Magic Lamp) |
| **Complete 22 Jobs & ABP Tables** | Ch. 5 (`Jobs`) | Ch. 6.0 (`Jobs` + Inheritance) | `src/data/jobsAndAbilities.ts` — All **22 PR Jobs** with level-by-level ABP (`12,813 ABP` exact sum, PR Dragoon `560 ABP`, Freelancer auto-mastery sync at 21/21), stat mods, Freelancer/Mime 14-passive inheritance, plus **4 GBA Bonus Jobs** clearly isolated |
| **Magic & Sub-Ability Mechanics** | Ch. 7.1–7.9 (`White`, `Black`, `Time`, `Blue`, `Summon`, `Songs`, `Animals`, `Gaia`, `Mix`) | Ch. 7.0 (`Action Abilities`) | `src/data/magicAndShops.ts` (all **107** spells/songs: 18W/18B/18T/15S/30Blue/8Songs) + `src/data/jobsAndAbilities.ts` (55 verified Mix recipes, 20 Gaia terrains, 9 Animals, 4 Dances, 12 Spellblade tier notes) |
| **Equipment, Battle-Usable Rods & Shops** | Ch. 6.1–6.5 (`Weapons`, `Armors`, `Accessories`, `Expendables`, `Key Items`) | Inline + `A_I_e_x` (`#36650`) | `src/data/itemsEncyclopedia.ts` (**230** PR items: 107W/58A/21Acc/26Con/18Key incl. Magic Lamp & story keys, 15 `battleCastSpell` weapons, 100% bidirectional drops) + `TOWN_SHOPS` (**16** PR stops incl. 1-item Karnak Fire Sale & Phantom Village hidden counters) |
| **Complete 302-Entry Bestiary** | Ch. 8 (`Bestiary` — 302 PR entries) | Ch. 11.0 (323 GBA) | `src/data/bestiary.ts` (**302** PR entries: 228 normal + 74 bosses, **81** one-run missable incl. `#254 Abductor`, 6 Gilgamesh entries, exact 4 Genji steals) + cold-load-safe `src/data/bestiaryMeta.ts` |
| **Collectibles, Pianos, 12 Sealed Weapons & Trophies** | Per-chapter counters + Pianos + Kuza | Ch. 11.0 Completionist Checklists | `src/data/chestsAndCollectibles.ts` (**215/90** chests, **56/16** hidden items, **8 Pianos**, **4 Tablets / 12 Sealed Weapons**, **Chicken Knife vs. Brave Blade**) + `src/data/achievementsAndEditions.ts` (**39 PS4/Steam / 38 Xbox = 1,000G**) |

---

## 2. Resolved Ground-Truth Discrepancies

1. **Chests (`215` vs `225/226/227` vs `252`):**
   - **215 canonical physical Treasure Chests** (`90` permanently missable) required for `Legendary Treasure Hunter` (PSNProfiles Walkthrough & TrueAchievements).
   - **Great Forest of Moore Exact Split & Fire Mechanics:** `12` total chests, **`9` permanently missable pre-fire** (Area 3 has one save circle; `#8 Elixir` & `#9 Morning Star` lie north/west past it, and walking west past `Morning Star` triggers the fire!). The **Aegis Shield / Flame Shield** choice chest spawns **after** the fire starts — walk north between the flames around the northeast tree to open it for `Aegis Shield` BEFORE entering the Moogle hole (waiting inside turns it into `Flame Shield` post-fire). The **3 post-fire/burned clearing chests** (`Aegis/Flame Shield`, `Flametongue`, `Ash`) remain revisitable in World 3. Exact missable sum: `1 + 8 + 1 + 4 + 15 + 12 + 5 + 3 + 2 + 7 + 4 + 9 (Moore) + 15 + 4 = 90`.
   - **225–227** is Steam's internal memory counter: PR double-increments all `12` Great Forest of Moore chests (`+12`), counts the Ship Graveyard crate (`+1`), and excludes Sunken Walse's oxygen chest (`-1`); PR v1.0.7 patched Lone Wolf's chests so inspecting them increments World Map area counts cleanly without blocking `Legendary Treasure Hunter`.
   - **252** is the SNES/PS1 Mr. Clio combined chest + hidden-item percentage (GBA = `335`).
2. **Hidden Items (`56` total, `16` permanently missable):**
   - Separate PR trophy (`Item Detector`): `56` total hidden items (`16` permanently missable: Castle Tycoon `9`, Castle Walse `6`, Walse Town `1`).
   - Verified post-audit locations: **Hidden Item #41 (Cottage)** is in **Surgate Castle's storage-room crate (World 3)** once the blocking scholar moves (NOT Moore's sheds), and **Phoenix Tower's 10 wall pots** comprise `4× Phoenix Down`, `5k/10k/15k/20k/25k gil` (5 pots), and `Aevis Killer` (25F).
3. **Bestiary (`302` PR entries, `81` one-run missable, NOT 288/297/309/323):**
   - `228` normal (`#001–#228`) + `74` bosses (`#229–#302`, ending with `#299 Omega`, `#300 Shinryu`, `#301 Exdeath`, `#302 Neo Exdeath`). Shared across save slots in PR.
   - **`#254 Abductor` (Deserted Island Tent):** Permanently missable (`81` total one-run missables) because losing the solo Bartz battle advances the story without logging `#254` (separate Bestiary slot from Castle of Bal `#258`).
   - **`#153 Sekhmet` (Pyramid 5F):** Unique one-kill encounter — despawns permanently after 1 defeat (use `Return` before killing if farming `Thief's Gloves`).
   - **PR Starred Clear Data:** Defeating `#301/#302` saves starred Clear Data returning to Tule prior to the final battle while retaining `#301/#302` (triggering `Field Research- Professional` at `302/302`), allowing return for recoverable `#299/#300/Ragnarok`, and respawning `#296` Necrophobe (Area 4).
   - ROM-accurate Level `0` preserved for `#041 Sergeant` and `#152 Grand Mummy`.
4. **Total Job Mastery ABP (`12,813` vs PSNProfiles' `12,583` prose typo) & PR Dragoon `560 ABP`:**
   - PR lowers Dragoon `Jump` from SFC's `50 ABP` to **`10 ABP`**, making PR Dragoon mastery **`560 ABP`** (down from SFC's `600`).
   - Summing every single one of the 21 leveled PR jobs across Vorxu, Jinsoku, GCGX (with PR Dragoon 560), and PSNProfiles' own table yields **`12,813 ABP`** (`690+700+635+730+580+350 + 1159+530+750+500+680 + 460+175+690+600+175 + 560+400+820+630 + 999`). PSNProfiles' prose figure `"12,583"` misadded its own table by `230`.
   - `Management Laborer` requires **ONE SINGLE CHARACTER** to master all 21 leveled jobs (auto-mastering Freelancer = all 22 jobs).
5. **Tule Piano #1 Myth Correction (`Piano Maestro`):**
   - Despite PSNProfiles/TrueAchievements claiming Tule's Piano locks after World 1, **Tule remains fully accessible in the Merged World (World 3)** — **ZERO of the 8 Pianos are permanently missable**.
6. **Blue Magic (`30/30` Non-Missable in PR) & Summons (`3` Permanently Missable):**
   - Every single one of the `30` Blue Magic spells has a World 3 / Interdimensional Rift fallback (`#289 Azulmagia` alone casts 28/30; `#203 Stingray` provides `Mighty Guard` via Control).
   - **Three Summons** are permanently missable: **`Shiva`** (W1 Castle Walse Water Tower), **`Catoblepas`** (W2 NW Forest; PR English name, not *Shoat*), and **`Carbuncle`** (W2 Castle Exdeath 10F).
   - **Three Bard Songs** are permanently missable: **`Romeo's Ballad`** (W1 Istory), **`Alluring Air`** (W1 Lix), and **`Mana's Paean`** (W3 Library of the Ancients roof before Pyramid Tablet #1).
7. **Exact 4 Gilgamesh Genji Steals (Resolving Shield/Armor Swaps):**
   - `#262` Xezat's Fleet = **`Genji Gloves`** (+ spawn `#263 Enkidu` `<6,000 HP`)
   - `#272` Castle Exdeath 11F (MUST open Empty Chest -> Transformed Phase 2) = **`Genji Helm`** (+ auto-drop `Excalipoor`)
   - `#295` Interdimensional Rift Final Floor Area 1 (Turn 1, `<30,000 HP` ends fight!) = **`Genji Shield`**
   - `#298` Interdimensional Rift Final Floor **Area 4** Necrophobe Fight (`<10,000 HP` without bursting to 0!) = **`Genji Armor`**
8. **Chemist Mix & Equipment Corrections:**
   - `Hero Cocktail` is a purchasable Chemist **`!Drink`** item (`110 gil`), NOT a `!Mix` recipe.
   - PR English uses **`Blessed Kiss`** (not *Kiss of Blessing*), **`Magus Rod`** (legacy *Wizard's Rod*), **`Gaia Bell`** (legacy *Earth Bell*), and **`Turtle Soup`** is an **enemy DEF/MDEF-halving debuff** (does NOT boost defense).
   - `Brave Blade` vs. `Chicken Knife` are in **Moore Village (World 3)** west clearing (NOT Phoenix Tower); PR v1.0.7 allows Brave Blade to recover `+1 ATK` per 5–6 victories, while Chicken Knife's 25% Flee proc is bypassed by `!Rapid Fire`/`!Mug`/`!Aim`/`Counter`.
9. **Additional Post-Audit Gameplay Verifications:**
   - **`Adventurous Wayfarer` Map Registry:** Explicitly tracks all three infamous missed locations: World 1 **Ship Graveyard** re-entry safety, **World 2 Chocobo Forest** (square forest at SE tip of Catoblepas's NW continent — permanently missable at PONR #3!), and World 3 **Mr. Clio's Unknown Cave (`???`)** (Submarine dive into the crescent sea south of Karnak).
   - **Karnak Town & Escape:** Fire Sale allows **1 item total** before immediate arrest (pick 1 Frost or Thunder Rod for `187 gil`); perimeter-wall hidden `Flame Rod` barrel opens **after** escaping Karnak Castle; defeat a **separate regular `#041 Sergeant`** random encounter before the exit fight so both `#041` and `#238 Iron Claw` log; timer expiry is a Game Over whereas escaping closes the castle.
   - **Fork Tower (PR Black / White Towers):** **Right (White / Power — Minotaur)** fights **FIRST**, immediately followed by a **10-second real-time timer** for the Left (Black / Magic) team to examine Flare or suffer Game Over.
   - **World 3 Power Pickups & Rift Split:** **Regole W3 Armor-Shop hidden passage** grants a free **4th Ribbon**; **Istory Falls top-of-waterfall** (via Boko upriver) grants the reusable 0-MP **`Magic Lamp`**; **Sunken Tower of Walse** enforces a **7-minute underwater breath timer** with a **5F oxygen refill chest**; **Interdimensional Rift** splits chests as **Ruins (`6`) / Forest (`4`: Dragon Fang, Ribbon, Enhancer, Lilith Rod) / Cave (`2`: Angel Ring, Coral Ring)**.
10. **Pixel Remaster vs. GBA Advance Isolation:**
    - PR omits Sealed Temple, Cloister of the Dead, 4 GBA Bonus Jobs (`Gladiator`, `Cannoneer`, `Oracle`, `Necromancer`), 3 GBA Superbosses (`Omega Mk.II`, `Neo Shinryu`, `Enuo`), and all 13 GBA bonus weapons/armor. All GBA deltas are cleanly isolated in `GBA_BONUS_JOBS` and `EDITION_DELTAS`.

---

## 3. Verified Primary & Cross-Check Source URLs

- **GameFAQs — `mynockx` FFV Pixel Remaster Guide & TOC:** https://gamefaqs.gamespot.com/pc/323470-final-fantasy-v-pixel-remaster/faqs/79709
- **GameFAQs — `Djibriel` FFV 100% Mechanical Reference:** https://gamefaqs.gamespot.com/pc/323470-final-fantasy-v-pixel-remaster/faqs/61876
- **GCGX — FF5 Pixel Remaster Datamine (Bestiary, Drops, ABP, Jobs, Magic, Shops, Kuza, Gilgamesh, Omega/Shinryu, Achievements):**
  - https://gcgx.games/ff5/re/monster.html
  - https://gcgx.games/ff5/re/drop.html
  - https://gcgx.games/ff5/enemy/abp.html
  - https://gcgx.games/ff5/enemy/gilgamesh.html
  - https://gcgx.games/ff5/enemy/omega.html
  - https://gcgx.games/ff5/re/shop.html
  - https://gcgx.games/ff5/re/trophy.html
  - https://gcgx.games/ff5/12.html
  - https://gcgx.games/ff5/brave_or_chicken.html
- **Jinsoku — FF5 Pixel Remaster Tables (Abilities, Inheritance, Bestiary & Missables):**
  - https://jinsoku.net/ff5/ability/ability_list.html
  - https://jinsoku.net/ff5/job/saikyo-job.html
  - https://jinsoku.net/ff5/monster/zukan.html
- **Vorxu — FF5 Pixel Remaster Database (Bestiary, Jobs, Magic, Weapons, Armor, Shops, Missables, Pianos):**
  - https://vorxu.com/final-fantasy-5-pixel-remaster/bestiary
  - https://vorxu.com/final-fantasy-5-pixel-remaster/jobs
  - https://vorxu.com/final-fantasy-5-pixel-remaster/weapons
  - https://vorxu.com/final-fantasy-5-pixel-remaster/armor
  - https://vorxu.com/final-fantasy-5-pixel-remaster/shops
  - https://vorxu.com/final-fantasy-5-pixel-remaster/missables
  - https://vorxu.com/final-fantasy-5-pixel-remaster/pianos
- **PSNProfiles — FFV Trophy Guide & 215/56 Walkthrough:**
  - https://psnprofiles.com/guide/16582-final-fantasy-v-trophy-guide
  - https://psnprofiles.com/guide/16583-final-fantasy-v-pixel-remaster-walkthrough
- **TrueAchievements — Xbox 38-Achievement (1,000G) List & Management Laborer:**
  - https://www.trueachievements.com/game/FINAL-FANTASY-V/achievements
  - https://www.trueachievements.com/a449590/management-laborer-achievement
- **SeekingTech — Missable Chests (90) & Hidden Items (16):**
  - https://seekingtech.com/final-fantasy-v-missable-chests-and-hidden-items-guide/
- **Final Fantasy Wiki — Version Differences, Bestiary, Missables, Jobs, Mix & Sealed Temple:**
  - https://finalfantasy.fandom.com/wiki/Final_Fantasy_V_version_differences
  - https://finalfantasy.fandom.com/wiki/Bestiary_(Final_Fantasy_V)
  - https://finalfantasy.fandom.com/wiki/Final_Fantasy_V_missable_content
