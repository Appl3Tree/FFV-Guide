/**
 * Lightweight cold-load search metadata for the Advance Bonus Postgame Guide.
 * Intentionally has ZERO imports from `gbaBonus.ts` so the Command Palette
 * never pulls the full bonus dataset into the initial bundle.
 *
 * Strictly spoiler-safe when `spoilerSafe === true` across all 18 protected terms
 * (both word-boundary and substring-token checks).
 */

export type GbaBonusMetaSubTab =
  | 'sealed-temple'
  | 'superbosses'
  | 'bonus-jobs'
  | 'cloister';

export interface GbaBonusSearchSummary {
  id: string;
  subTab: GbaBonusMetaSubTab;
  anchorId: string;
  title: string;
  spoilerTitle?: string;
  subtitle: string;
  spoilerSubtitle?: string;
  keywords: string;
  spoilerKeywords?: string;
  badge: string;
}

export const GBA_BONUS_SEARCH_SUMMARIES: readonly GbaBonusSearchSummary[] = [
  // 4 Sub-Tab Overviews
  {
    id: 'gba-tab-sealed-temple',
    subTab: 'sealed-temple',
    anchorId: 'sealed-temple-unlock',
    title: 'Sealed Temple — Unlock, Walkthrough & Puzzles (Advance)',
    subtitle:
      'Advance & 2013/2015 ports only (not in Pixel Remaster) · 12 Weapons -> Clear Save -> 10 wings + Hall of Tranquility',
    keywords:
      'gba advance bonus dungeon sealed temple unlock clear save skull switch hall of souls hall of doubt hall of watchmen titans grotto river of souls heart of ronka abyssal falls hall of tranquility tomb of memory dragons lair lethe court softener timer behemoth stone puzzle chain lifts pixel remaster edition comparison',
    spoilerKeywords:
      "Neo Exdeath Merged World Interdimensional Rift Shinryu's Lair Shinryu's Roost Enuo",
    badge: 'Advance',
  },
  {
    id: 'gba-tab-superbosses',
    subTab: 'superbosses',
    anchorId: 'boss-grand-aevis',
    title: 'Sealed Temple Bosses & Superbosses (Advance)',
    subtitle:
      'All 7 Sealed Temple bosses: Gil Turtle, Grand Aevis, Archeodemon, Guardian, and 3 endgame superbosses',
    keywords:
      'gba advance sealed temple bosses superbosses gil turtle grand aevis archeodemon guardian upgraded machine dragon ancient void sovereign setups counters',
    spoilerKeywords: 'Omega Mk.II Omega Neo Shinryu Shinryu Enuo',
    badge: 'Superbosses',
  },
  {
    id: 'gba-tab-bonus-jobs',
    subTab: 'bonus-jobs',
    anchorId: 'job-gladiator',
    title: '4 Advance Bonus Jobs — Gladiator, Cannoneer, Oracle & Necromancer',
    subtitle:
      'Complete Ability Points (ABP) trees (700 / 500 / 520 / 750), !Finisher, 48 !Combine recipes, !Predict 0–9 & 10 Dark Arts',
    keywords:
      'gba advance bonus jobs 26 jobs gladiator cannoneer oracle necromancer 700 500 520 750 abp crystal shards ammo merchant',
    spoilerKeywords: 'Krile Enuo',
    badge: 'Bonus Jobs',
  },
  {
    id: 'gba-tab-cloister',
    subTab: 'cloister',
    anchorId: 'cloister-overview',
    title: 'Cloister of the Dead — 30-Boss Gauntlet (Advance)',
    subtitle:
      '6 Waves × 5 consecutive bosses · Logs missed Bestiary entries · Completion Trophy: Medal of Smiting',
    keywords:
      'gba advance cloister of the dead 30 boss gauntlet 6 waves medal of smiting smiter of evil bestiary recovery no steals no drops middle door',
    spoilerKeywords: 'Enuo Halicarnassus Necrophobe',
    badge: 'Cloister',
  },

  // Exclusive Gear Summaries (High-Recall Weapon / Armor / Accessory / Trophy Entries)
  {
    id: 'gba-gear-ultima-weapon',
    subTab: 'sealed-temple',
    anchorId: 'gear-ultima-weapon',
    title: 'Ultima Weapon (Advance Exclusive Sword · ATK 180)',
    subtitle: 'STR/AGI/STA +2 · Spellblade OK · Post-boss chest in Dragon’s Lair',
    spoilerSubtitle: "STR/AGI/STA +2 · Spellblade OK · Post-boss chest after Neo Shinryu in Shinryu's Lair",
    keywords:
      'ultima weapon sword atk 180 advance exclusive sealed temple dragons lair best sword',
    spoilerKeywords: "Neo Shinryu Shinryu Shinryu's Lair",
    badge: 'Advance Gear',
  },
  {
    id: 'gba-gear-force-shield',
    subTab: 'sealed-temple',
    anchorId: 'gear-force-shield',
    title: 'Force Shield (Advance Exclusive Shield · Nulls All 8 Elements)',
    subtitle: 'DEF 15 · EVA 10% · Guaranteed drop from Tomb of Memory Mk.II Superboss',
    spoilerSubtitle: 'DEF 15 · EVA 10% · Guaranteed drop from Omega Mk.II in Tomb of Memory',
    keywords:
      'force shield advance exclusive nullifies all 8 elements almagest holy tomb of memory shield',
    spoilerKeywords: 'Omega Mk.II Omega',
    badge: 'Advance Gear',
  },
  {
    id: 'gba-gear-weapons-pack',
    subTab: 'sealed-temple',
    anchorId: 'gear-apocalypse',
    title: 'Sealed Temple Exclusive Weapons (Apocalypse, Mutsunokami, Longinus & More)',
    subtitle:
      'Apocalypse (145), Mutsunokami (50% crit), Earthbreaker (Ironclad steal), Longinus (2x Jump), Fairy’s Bow, Kagenui, Gladius, Mace of Zeus, Demon’s Rod',
    keywords:
      'apocalypse mutsunokami earthbreaker ironclad steal longinus fairys bow fairy bow kagenui gladius mace of zeus demons rod sealed temple weapons advance exclusive',
    badge: 'Advance Gear',
  },
  {
    id: 'gba-gear-armor-accessories',
    subTab: 'sealed-temple',
    anchorId: 'gear-maximillian',
    title: 'Sealed Temple Exclusive Armor & Accessories (Maximillian, Chaos Orb & More)',
    subtitle:
      'Maximillian (DEF 27), Vishnu Vest, Robe of Lords, Grand Helm, Royal Crown, Hyper Wrist, Sorcerer’s Mantle, Chaos Orb, Crystal Orb',
    keywords:
      'maximillian vishnu vest robe of lords grand helm grand helmet royal crown hyper wrist sorcerers mantle chaos orb crystal orb advance exclusive armor accessory undead regen',
    badge: 'Advance Gear',
  },
  {
    id: 'gba-gear-medal-of-smiting',
    subTab: 'cloister',
    anchorId: 'gear-medal-of-smiting',
    title: 'Medal of Smiting (Cloister of the Dead Trophy)',
    subtitle: 'Key item awarded by the cavern NPC after clearing all 6 Waves (30 bosses)',
    keywords:
      'medal of smiting smiter of evil trophy key item cloister of the dead reward 30 bosses',
    badge: 'Trophy',
  },

  // All 7 Sealed Temple Bosses
  {
    id: 'gba-boss-gil-turtle',
    subTab: 'superbosses',
    anchorId: 'boss-gil-turtle',
    title: '#282 Gil Turtle (River of Souls B2 · 40,000 HP)',
    subtitle: 'Weak: Ice · Death Earthquake (cast Float!) · Drops Grand Helm',
    keywords:
      'gil turtle 282 river of souls 40000 hp grand helm float earthquake ice blizzaga sealed temple boss',
    badge: 'Temple Boss',
  },
  {
    id: 'gba-boss-grand-aevis',
    subTab: 'superbosses',
    anchorId: 'boss-grand-aevis',
    title: '#315 Grand Aevis (Sealed Temple Arena · 42,000 HP)',
    subtitle: '2x Dark Elemental (5,500 HP) · Needs 5:00 Softener · Drops Fairy’s Bow',
    keywords:
      'grand aevis 315 dark elemental arena softener timer 5:00 fairys bow ribbon angel ring aevis killer sealed temple boss',
    badge: 'Temple Boss',
  },
  {
    id: 'gba-boss-archeodemon',
    subTab: 'superbosses',
    anchorId: 'boss-archeodemon',
    title: '#316 Archeodemon (Dungeon Cell · Lv. 17 · 50,000 HP)',
    subtitle: 'Absorbs all 8 elements · Counters physicals with self-Death heal · Drops Chaos Orb',
    keywords:
      'archeodemon 316 jail key dungeon cell absorbs all elements self death heal meteor quick chaos orb lethe court unlock',
    badge: 'Temple Boss',
  },
  {
    id: 'gba-boss-guardian',
    subTab: 'superbosses',
    anchorId: 'boss-guardian',
    title: '#317–#320 Guardian, Launchers & Wave Cannon (Lethe Court · 55,000 HP)',
    subtitle: 'Invulnerable until Launchers fall · Wave Cannon 128% countdown · Drops Crystal Orb',
    keywords:
      'guardian 317 318 319 320 launcher wave cannon stairs of destiny lethe court crystal orb 128% capacity jump',
    badge: 'Temple Boss',
  },
  {
    id: 'gba-boss-machine-mk2',
    subTab: 'superbosses',
    anchorId: 'boss-machine-mk2',
    title: '#321 Upgraded Machine Superboss (Mk.II · 65,000 HP)',
    spoilerTitle: '#321 Omega Mk.II (Tomb of Memory · 65,000 HP)',
    subtitle: '3-element Barrier Change · Anti-Rapid Fire counter · Romeo’s Ballad lock · Drops Force Shield',
    keywords:
      '321 upgraded machine superboss mk ii mk2 tomb of memory throne room barrier change romeos ballad song lock force shield flame ring analyze',
    spoilerKeywords: 'Omega Mk.II Omega',
    badge: 'Superboss',
  },
  {
    id: 'gba-boss-dragon-neo',
    subTab: 'superbosses',
    anchorId: 'boss-dragon-neo',
    title: '#322 Upgraded Dragon Superboss (65,000 HP)',
    spoilerTitle: "#322 Neo Shinryu (Shinryu's Roost · 65,000 HP)",
    subtitle: '4-slot False Image · Mighty Guard opener · Giga Flare -> Meteor death counter · Ultima Weapon chest',
    keywords:
      '322 upgraded dragon superboss dragons lair roost false image dummy mighty guard judgement staff giga flare meteor death cower dragoon jump dragon lance ultima weapon',
    spoilerKeywords: "Neo Shinryu Shinryu Shinryu's Lair Shinryu's Roost",
    badge: 'Superboss',
  },
  {
    id: 'gba-boss-void-sovereign',
    subTab: 'superbosses',
    anchorId: 'boss-void-sovereign',
    title: '#323 Ancient Void Sovereign (Lethe Court · 60,000 + 60,000 HP)',
    spoilerTitle: '#323 Enuo (Lethe Court · 60,000 + 60,000 HP)',
    subtitle: 'Phase 1 invulnerable hands · Phase 2 permanent Protect/Shell & Bone Mail steal · Unlocks Necromancer',
    keywords:
      '323 ancient void sovereign lethe court the void 120000 hp dimension zero grand cross bone mail steal necromancer unlock cloister unlock ribbon angel ring',
    spoilerKeywords: 'Enuo',
    badge: 'Final Bonus Boss',
  },

  // All 4 Bonus Jobs & Signature Sub-System Tables
  {
    id: 'gba-job-gladiator',
    subTab: 'bonus-jobs',
    anchorId: 'job-gladiator',
    title: 'Gladiator (Advance Bonus Job · 700 ABP)',
    subtitle: 'STR +26 (50) · Lure (30), !Finisher (70), Long Reach (150), !Bladeblitz (450 · exact 75%)',
    keywords:
      'gladiator 700 abp lure finisher 9999 elemental crystal long reach bladeblitz 75% str 50 bonus job',
    spoilerKeywords: 'Krile',
    badge: 'Bonus Job',
  },
  {
    id: 'gba-job-cannoneer',
    subTab: 'bonus-jobs',
    anchorId: 'job-cannoneer',
    title: 'Cannoneer (Advance Bonus Job · 500 ABP)',
    subtitle: '!Open Fire (50), EXP Up (150 · 1.5x EXP), !Combine (300 · 48 unblockable AoE recipes)',
    keywords:
      'cannoneer 500 abp open fire x shot exp up combine buckshot blastshot blitzshot ammo merchant bonus job',
    badge: 'Bonus Job',
  },
  {
    id: 'gba-job-oracle',
    subTab: 'bonus-jobs',
    anchorId: 'job-oracle',
    title: 'Oracle (Advance Bonus Job · 520 ABP)',
    subtitle: 'MAG +36 (60!) · !Condemn (20), !Predict (50), ABP Up (150), Read Ahead (300)',
    keywords:
      'oracle 520 abp mag 60 condemn predict abp up read ahead softener sprint bonus job',
    badge: 'Bonus Job',
  },
  {
    id: 'gba-job-necromancer',
    subTab: 'bonus-jobs',
    anchorId: 'job-necromancer',
    title: 'Necromancer (Advance Bonus Job · 750 ABP)',
    subtitle: 'Innate Undead (Chaos Orb Regen!) · !Oath (15), !Dark Arts Lv. 1–5 (30–200), Undead (300)',
    keywords:
      'necromancer 750 abp oath dark arts undead chaos orb regen white wind drain touch bonus job',
    spoilerKeywords: 'Enuo',
    badge: 'Bonus Job',
  },
  {
    id: 'gba-table-combine',
    subTab: 'bonus-jobs',
    anchorId: 'gba-combine-recipes',
    title: '!Combine — All 16 Cannon Recipe Families (48 Recipes)',
    subtitle: 'Needle Cannon (3,000 fixed), Chaos Cannon (Death), Slow Cannon, Vulner Cannon, Killer/Dragon/Divine Shots',
    keywords:
      'combine recipes 48 needle cannon 3000 chaos cannon slow cannon vulner cannon killer cannon dragon cannon divine cannon flame spark water quake dark mini power silver buckshot blastshot blitzshot',
    badge: 'Combine',
  },
  {
    id: 'gba-table-predict',
    subTab: 'bonus-jobs',
    anchorId: 'gba-predict-table',
    title: '!Predict (0–9 MP Digit Chart) & !Condemn (8 Delayed Spells)',
    subtitle: 'Safe 0 -> 7 -> 0 Loop (Cleansing -> Blessing) · Digit 5 Divine Judgment · Avoid Digit 9 Pestilence',
    keywords:
      'predict mp digit table 0 7 0 loop cleansing deluge eruption starfall rockslide divine judgment healing wind blessing hurricane pestilence condemn rejuvenation recuperation brimstone black frost judgement salientia doom still wing',
    badge: 'Oracle',
  },
  {
    id: 'gba-table-dark-arts',
    subTab: 'bonus-jobs',
    anchorId: 'gba-dark-arts',
    title: '!Dark Arts — All 10 Necromancer Spells & Learning Enemies',
    subtitle: 'Drain Touch, Dark Haze, Deep Freeze, Evil Mist, Meltdown, Hellwind, Chaos Drive, Curse, Dark Flare, Doomsday',
    keywords:
      'dark arts 10 spells drain touch dark haze deep freeze evil mist meltdown hellwind chaos drive curse dark flare doomsday mindflayer lemure exoray assassin zombie dragon liquid flame claret dragon stingray mini satana ironclad tonberry hades',
    spoilerKeywords: "Exdeath's Soul Exdeath Interdimensional Rift",
    badge: 'Dark Arts',
  },

  // Cloister Wave Highlights
  {
    id: 'gba-cloister-waves',
    subTab: 'cloister',
    anchorId: 'cloister-waves',
    title: 'Cloister of the Dead — All 6 Waves & 30 Boss Tactics',
    subtitle:
      'Wave 1 Gil Turtle · Wave 2 Minotaur/Trio · Wave 3 Archeodemon · Wave 4 Jackanapes/Twintania · Wave 5 Omniscient · Wave 6 Finale',
    keywords:
      'cloister waves 1 2 3 4 5 6 wing raptor garula siren magissa forza gil turtle liquid flame soul cannon purobolos minotaur triton nereid phobos byblos tyrannosaur dragon pod archeodemon apanda manticore adamantoise jackanapes calofisteri twintania omniscient wendigo sandworm atomos void castle sorceress crystal melusine catastrophe azulmagia void barrier fiend',
    spoilerKeywords: 'Halicarnassus Necrophobe',
    badge: '30 Bosses',
  },
];
