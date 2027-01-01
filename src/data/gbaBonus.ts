/**
 * Isolated Advance Bonus Postgame Guide data for Final Fantasy V Advance
 * and the discontinued 2013/2015 Mobile & Old Steam releases.
 *
 * Completely separate from Pixel Remaster main walkthrough and progress IDs.
 * Every non-`spoiler*` field is 100% spoiler-safe against all 18 protected terms.
 */

export type GbaBonusSubTab =
  | 'sealed-temple'
  | 'superbosses'
  | 'bonus-jobs'
  | 'cloister';

export interface GbaBonusMilestone {
  id: string;
  order: number;
  subTab: GbaBonusSubTab;
  title: string;
  spoilerTitle?: string;
  detail: string;
  spoilerDetail?: string;
  anchorId: string;
}

export interface GbaEditionComparisonRow {
  id: string;
  edition: string;
  releaseWindow: string;
  jobCount: number;
  hasBonusJobs: boolean;
  hasSealedTemple: boolean;
  hasCloister: boolean;
  summary: string;
  spoilerSummary?: string;
}

export interface SealedTempleUnlockStage {
  id: string;
  stageNumber: number;
  when: string;
  title: string;
  spoilerTitle?: string;
  requirements: readonly string[];
  spoilerRequirements?: readonly string[];
  steps: readonly string[];
  spoilerSteps?: readonly string[];
  reward: string;
  spoilerReward?: string;
  tip?: string;
}

export interface SealedTempleUnlockGuide {
  notice: string;
  overview: string;
  spoilerOverview?: string;
  stages: readonly SealedTempleUnlockStage[];
}

export interface SealedTempleRegion {
  id: string;
  order: number;
  name: string;
  spoilerName?: string;
  phase: 'Opening Wings' | 'Mid-Temple' | 'Safe Hub' | 'Optional Wing' | 'Final Wing';
  isSafeHub?: boolean;
  isOptional?: boolean;
  subAreas: readonly string[];
  spoilerSubAreas?: readonly string[];
  summary: string;
  spoilerSummary?: string;
  routeSteps: readonly string[];
  spoilerRouteSteps?: readonly string[];
  puzzleNote?: string;
  spoilerPuzzleNote?: string;
  notableLoot: readonly string[];
  bossIds: readonly string[];
}

export type SealedTempleGearCategory =
  | 'weapon'
  | 'shield'
  | 'armor'
  | 'helm'
  | 'accessory'
  | 'trophy';

export interface SealedTempleGearItem {
  id: string;
  name: string;
  category: SealedTempleGearCategory;
  itemType: string;
  primaryStat: string;
  bonusStats: string;
  specialEffect: string;
  location: string;
  spoilerLocation?: string;
  caveat?: string;
}

export interface SealedTempleBoss {
  id: string;
  bestiaryNo: string;
  name: string;
  spoilerName?: string;
  location: string;
  spoilerLocation?: string;
  optional: boolean;
  level: number;
  hp: string;
  mp: string;
  speed: string;
  defense: string;
  magicDefense: string;
  evasion: string;
  magicEvasion: string;
  enemyTypes: readonly string[];
  weaknesses: readonly string[];
  absorbs: readonly string[];
  immunities: readonly string[];
  steal: string;
  drop: string;
  rewardNote?: string;
  spoilerRewardNote?: string;
  addsSummary?: string;
  phasesAndCounters: readonly string[];
  winningSetups: readonly string[];
  spoilerWinningSetups?: readonly string[];
  statNote?: string;
}

export interface GbaBonusJobLevel {
  level: number;
  ability: string;
  kind: 'Command' | 'Support';
  abp: number;
  cumulativeAbp: number;
  effect: string;
}

export interface GbaBonusJobGuide {
  id: string;
  name: string;
  totalAbp: number;
  unlockSummary: string;
  spoilerUnlockSummary?: string;
  statMods: string;
  statConflictNote?: string;
  defaultCommand: string;
  innateAndInheritance: string;
  equipment: string;
  levels: readonly GbaBonusJobLevel[];
  bestCombos: readonly string[];
  specialNote?: string;
  spoilerSpecialNote?: string;
}

export interface FinisherOddsRow {
  jobLevel: string;
  missChance: string;
  critChance: string;
  elemental9999Chance: string;
}

export interface FinisherCrystalElement {
  hero: string;
  spoilerHero?: string;
  element: 'Wind' | 'Water' | 'Fire' | 'Earth';
}

export interface CombineRecipeFamily {
  id: string;
  catalyst: string;
  shotName: string;
  shotPower: string;
  burstName: string;
  burstPower: string;
  cannonName: string;
  cannonPower: string;
  effect: string;
}

export interface CondemnSpellEntry {
  name: string;
  mirrorSpell: string;
  effect: string;
}

export interface PredictMpDigitEntry {
  digit: number;
  spell: string;
  power: string;
  target: 'All Enemies' | 'Party Only' | 'Enemies (Damage) & Party (Heal)' | 'Everyone (Party + Enemies)';
  safe: boolean;
  effect: string;
}

export interface DarkArtSpell {
  id: string;
  tier: 1 | 2 | 3 | 4 | 5;
  name: string;
  mp: number;
  power: string;
  target: string;
  element: string;
  effect: string;
  learnFrom: string;
  spoilerLearnFrom?: string;
  note?: string;
}

export interface CloisterOverview {
  unlockCondition: string;
  spoilerUnlockCondition?: string;
  entrance: string;
  structure: string;
  rules: readonly string[];
  notIncludedNote: string;
  spoilerNotIncludedNote?: string;
  rewardName: string;
  rewardDescription: string;
}

export interface CloisterBossEntry {
  order: number;
  name: string;
  spoilerName?: string;
  hp: string;
  tactics: string;
  note?: string;
}

export interface CloisterWave {
  wave: number;
  title: string;
  prepTip: string;
  bosses: readonly CloisterBossEntry[];
}

export const GBA_BONUS_MILESTONES: readonly GbaBonusMilestone[] = [
  {
    id: 'gb-check-three-shards',
    order: 1,
    subTab: 'bonus-jobs',
    title: 'Claim the 3 World 3 Crystal Shards (Gladiator, Cannoneer, Oracle)',
    detail:
      'Unseal all 12 Legendary Weapons in Kuza Castle, dive into the bubbling southern sea trench southwest of Phantom Village, and pick up all three shards inside the entrance cavern.',
    anchorId: 'sealed-temple-unlock',
  },
  {
    id: 'gb-check-temple-unlock',
    order: 2,
    subTab: 'sealed-temple',
    title: 'Load Clear Data and open the Sealed Temple',
    detail:
      'Beat the Final Void Avatar, save Clear Data, reload it, return to the southern underwater cavern, press the skull switch, and enter the left door.',
    spoilerDetail:
      'Beat Neo Exdeath, save Clear Data, reload it, return to the southern underwater cavern, press the skull switch, and enter the left door.',
    anchorId: 'sealed-temple-unlock',
  },
  {
    id: 'gb-check-grand-aevis',
    order: 3,
    subTab: 'superbosses',
    title: 'Defeat Grand Aevis in the Sealed Temple Arena',
    detail:
      'Catch a Behemoth for the River of Souls NPC, deliver the 5:00-minute softener to the Arena statue, defeat Grand Aevis, and claim Fairy’s Bow.',
    anchorId: 'boss-grand-aevis',
  },
  {
    id: 'gb-check-archeodemon',
    order: 4,
    subTab: 'superbosses',
    title: 'Defeat Archeodemon in the Dungeon cell',
    detail:
      'Get the Jail Key in the Hall of Tranquility, unlock the middle cell in the Entrance Dungeon, win using non-elemental magic, and claim the Chaos Orb.',
    anchorId: 'boss-archeodemon',
  },
  {
    id: 'gb-check-guardian',
    order: 5,
    subTab: 'superbosses',
    title: 'Defeat Guardian on the Stairs of Destiny',
    detail:
      'Reach Lethe Court via the south warp in the Hall of Tranquility, break Wave Cannon and both Launchers, defeat Guardian, and claim the Crystal Orb.',
    anchorId: 'boss-guardian',
  },
  {
    id: 'gb-check-machine-mk2',
    order: 6,
    subTab: 'superbosses',
    title: 'Defeat Upgraded Machine Superboss (Mk.II)',
    spoilerTitle: 'Defeat Omega Mk.II',
    detail:
      'Clear the optional Tomb of Memory wing west of the Hall of Tranquility, beat the barrier-shifting superboss, and claim the Force Shield.',
    spoilerDetail:
      'Clear the optional Tomb of Memory wing west of the Hall of Tranquility, beat Omega Mk.II, and claim the Force Shield.',
    anchorId: 'boss-machine-mk2',
  },
  {
    id: 'gb-check-dragon-neo',
    order: 7,
    subTab: 'superbosses',
    title: 'Defeat Upgraded Dragon Superboss and claim Ultima Weapon',
    spoilerTitle: 'Defeat Neo Shinryu and claim Ultima Weapon',
    detail:
      'Flip the northern switch in Decedent’s Path to unseal Dragon’s Lair in Abyssal Falls B2, win the battle, and open the Ultima Weapon chest.',
    spoilerDetail:
      'Flip the northern switch in Decedent’s Path to unseal Shinryu’s Lair in Abyssal Falls B2, defeat Neo Shinryu, and open the Ultima Weapon chest.',
    anchorId: 'boss-dragon-neo',
  },
  {
    id: 'gb-check-void-sovereign',
    order: 8,
    subTab: 'superbosses',
    title: 'Defeat Ancient Void Sovereign and unlock Necromancer',
    spoilerTitle: 'Defeat Enuo and unlock Necromancer',
    detail:
      'Clear both phases at the end of Lethe Court to earn the Necromancer Crystal Shard and permanently open the middle door to the Cloister of the Dead.',
    spoilerDetail:
      'Clear both phases of Enuo at the end of Lethe Court to earn the Necromancer Crystal Shard and permanently open the middle door to the Cloister of the Dead.',
    anchorId: 'boss-void-sovereign',
  },
  {
    id: 'gb-check-dark-arts',
    order: 9,
    subTab: 'bonus-jobs',
    title: 'Learn all 10 Necromancer Dark Arts spells',
    detail:
      'Land the final blow as a Necromancer on the matching monster for all 10 Dark Arts from Drain Touch through Doomsday.',
    anchorId: 'gba-dark-arts',
  },
  {
    id: 'gb-check-cloister-30',
    order: 10,
    subTab: 'cloister',
    title: 'Clear all 6 Waves (30 bosses) of the Cloister of the Dead',
    detail:
      'Survive all six consecutive five-boss waves behind the middle cavern door and speak to the cavern NPC to earn the Medal of Smiting.',
    anchorId: 'cloister-overview',
  },
];

export const ALL_GBA_BONUS_CHECK_IDS: readonly string[] = GBA_BONUS_MILESTONES.map(
  (item) => item.id,
);

export const GBA_EDITION_COMPARISON: readonly GbaEditionComparisonRow[] = [
  {
    id: 'edition-snes-ps1',
    edition: 'Super Famicom & PlayStation (FF Anthology)',
    releaseWindow: '1992 (SNES) · 1998–2002 (PS1)',
    jobCount: 22,
    hasBonusJobs: false,
    hasSealedTemple: false,
    hasCloister: false,
    summary:
      'Original 22-job release. The Ancient Void Sovereign is only mentioned in backstory, and there is no postgame bonus dungeon or boss gauntlet.',
    spoilerSummary:
      'Original 22-job release. Enuo is only mentioned in backstory, and there is no postgame bonus dungeon or boss gauntlet.',
  },
  {
    id: 'edition-gba',
    edition: 'Game Boy Advance (FFV Advance)',
    releaseWindow: '2006–2007',
    jobCount: 26,
    hasBonusJobs: true,
    hasSealedTemple: true,
    hasCloister: true,
    summary:
      'Introduced all 4 bonus jobs (Gladiator, Cannoneer, Oracle, Necromancer), the full Sealed Temple postgame dungeon with extra superbosses, the 30-boss Cloister of the Dead, Bestiary (#1–#323), Quick Save, and Music Player.',
    spoilerSummary:
      'Introduced all 4 bonus jobs (Gladiator, Cannoneer, Oracle, Necromancer), the full Sealed Temple with Omega Mk.II, Neo Shinryu, and Enuo, the 30-boss Cloister of the Dead, Bestiary (#1–#323), Quick Save, and Music Player.',
  },
  {
    id: 'edition-legacy-mobile-steam',
    edition: 'Discontinued Mobile & Old Steam Port',
    releaseWindow: '2013 (iOS/Android) · 2015 (Old Steam)',
    jobCount: 26,
    hasBonusJobs: true,
    hasSealedTemple: true,
    hasCloister: true,
    summary:
      'Carried over all 26 jobs, the Sealed Temple, and the Cloister of the Dead with redrawn sprites and touch-friendly menus. Removed from storefronts after July 27, 2021.',
    spoilerSummary:
      'Carried over all 26 jobs, the Sealed Temple with Enuo, and the Cloister of the Dead with redrawn sprites and touch-friendly menus. Removed from storefronts after July 27, 2021.',
  },
  {
    id: 'edition-pixel-remaster',
    edition: 'Pixel Remaster (PC, Mobile, Switch, PS4, Xbox)',
    releaseWindow: '2021–2024',
    jobCount: 22,
    hasBonusJobs: false,
    hasSealedTemple: false,
    hasCloister: false,
    summary:
      'Does NOT include any of the 4 bonus jobs, the Sealed Temple, its extra superbosses, or the Cloister of the Dead. Built closely on the 1992 original with arranged music, minimaps, encounter toggles, Bestiary (#1–#302), and 0–4x EXP/Ability Points (ABP) boosts.',
  },
];

export const SEALED_TEMPLE_UNLOCK: SealedTempleUnlockGuide = {
  notice:
    'Advance and discontinued 2013/2015 Mobile & Old Steam versions only. Pixel Remaster players do not have these jobs, areas, or boss fights — none of these checkboxes count toward Pixel Remaster 100% completion.',
  overview:
    'The bonus cavern opens in three clean steps: first you grab three bonus jobs in World 3 before the final boss, then you beat the story to unlock the Sealed Temple on Clear Data, and finally you clear the Sealed Temple to earn Necromancer and open the 30-boss Cloister of the Dead.',
  spoilerOverview:
    'The bonus cavern opens in three clean steps: first you grab three bonus jobs in the Merged World before Neo Exdeath, then you beat Neo Exdeath to unlock the Sealed Temple on Clear Data, and finally you defeat Enuo to earn Necromancer and open the 30-boss Cloister of the Dead.',
  stages: [
    {
      id: 'unlock-stage-1',
      stageNumber: 1,
      when: 'World 3 (Before the Final Boss)',
      title: 'Open the Southern Sea Trench & Claim 3 Bonus Jobs',
      requirements: [
        'Collect all 4 Elemental Tablets in World 3.',
        'Unseal all 12 Legendary Weapons inside Kuza Castle.',
      ],
      spoilerRequirements: [
        'Collect all 4 Elemental Tablets in the Merged World.',
        'Unseal all 12 Legendary Weapons inside Kuza Castle.',
      ],
      steps: [
        'Leave Kuza Castle after unsealing the 12th weapon. A scholar reports an earthquake in the southern ocean.',
        'Board the Submarine and search the unmarked ocean south/southwest of Phantom Village (south of Crescent) for a bubbling underwater trench.',
        'Dive directly over the bubbling crack to get pulled inside the hidden entrance cavern (???).',
        'Pick up all three Crystal Shards sitting right inside the open entrance room (there is no right door — only a skull switch and two sealed doors to the left and center).',
        'Watch the short scene with the traveling ammo merchant. He then moves to Crescent, Karnak, and Castle of Bal to sell Buckshot, Blastshot, and Blitzshot.',
      ],
      reward: 'Unlocks Gladiator, Cannoneer, and Oracle immediately for the rest of World 3.',
      tip: 'Fun extra: cruise east underwater from the new sea trench to spot a giant stone Mo’ai head on the ocean floor.',
    },
    {
      id: 'unlock-stage-2',
      stageNumber: 2,
      when: 'Postgame (Clear Save Required)',
      title: 'Press the Skull Switch & Enter the Sealed Temple',
      requirements: [
        'Defeat the Final Void Avatar and watch the ending credits.',
        'Save Clear Data when prompted and load that Clear Save.',
      ],
      spoilerRequirements: [
        'Defeat Neo Exdeath and watch the ending credits.',
        'Save Clear Data when prompted and load that Clear Save.',
      ],
      steps: [
        'Return by Submarine to the exact same bubbling southern sea trench cavern.',
        'Examine the skull switch on the central pillar — it is no longer jammed and shifts the cavern to a new destination.',
        'Enter the left door, use the Save Point just inside, and head into the Sealed Temple.',
      ],
      reward: 'Full access to the Sealed Temple, its exclusive gear, and its superbosses.',
      tip: 'Stock up on Ribbons, Angel Rings, Flame Rings, Coral Rings, Elixirs, and Cannoneer ammo before heading deep inside.',
    },
    {
      id: 'unlock-stage-3',
      stageNumber: 3,
      when: 'After Clearing Lethe Court',
      title: 'Claim Necromancer & Open the Cloister of the Dead',
      requirements: [
        'Defeat the Ancient Void Sovereign at the end of Lethe Court.',
      ],
      spoilerRequirements: [
        'Defeat Enuo at the end of Lethe Court.',
      ],
      steps: [
        'After winning the final Sealed Temple battle, you warp back to the entrance cavern automatically.',
        'Claim the fourth bonus Crystal Shard and listen to the cavern NPC explain how Necromancer learns Dark Arts.',
        'Walk through the newly opened middle door whenever you are ready to challenge the 30-boss Cloister of the Dead.',
      ],
      reward: 'Unlocks the Necromancer job and permanently opens the Cloister of the Dead.',
    },
  ],
};

export const SEALED_TEMPLE_REGIONS: readonly SealedTempleRegion[] = [
  {
    id: 'region-entrance',
    order: 1,
    name: 'Sealed Temple: Entrance, Dungeon, Corridor & Arena',
    phase: 'Opening Wings',
    subAreas: ['Entrance', 'Dungeon (Left Door)', 'Corridor (Right Door)', 'Arena (Central Door)'],
    summary:
      'The main hub of the Sealed Temple. Three doors branch from the Entrance: Dungeon on the left, Corridor on the right, and the locked Arena in the center.',
    routeSteps: [
      'Left Door (Dungeon): Use Thief’s Find Passages along the east wall for Blastshot and Buckshot. The middle jail cell holds Archeodemon, locked until you get the Jail Key later.',
      'Right Door (Corridor): The southern fork holds two warp orbs (the left orb shortcuts to upper Titan’s Grotto — save that for your timed run). Go west into the Hall of Souls.',
      'Central Door (Arena — unlocked after the River of Souls Behemoth task): Take the south fork for Dark Matter, a hidden west passage for Hero Cocktail, and Holy Water further south. In the east room, take the hidden east passage for Gladius, then examine the petrified statue at the north end.',
    ],
    puzzleNote:
      'You MUST examine the petrified statue in the Arena before the Hall of Watchmen NPC will give you the 5:00-minute All-Purpose Softener.',
    notableLoot: ['Gladius', 'Blastshot', 'Buckshot', 'Dark Matter', 'Hero Cocktail', 'Holy Water', "Fairy's Bow (Grand Aevis drop)", 'Chaos Orb (Archeodemon drop)'],
    bossIds: ['boss-grand-aevis', 'boss-archeodemon'],
  },
  {
    id: 'region-hall-of-souls',
    order: 2,
    name: 'Hall of Souls',
    phase: 'Opening Wings',
    subAreas: ['Hall of Souls'],
    summary:
      'A flooded-tower wing west of the Right Corridor with hidden ammo stashes and northern floor pitfalls.',
    routeSteps: [
      'Follow the hidden passage on the west side to grab 2x Blitzshot (avoid walking north here or you will fall through pitfalls).',
      'From the central crossroads, take the hidden passage east for 2x Blastshot.',
      'Head south through the main doorway into the Hall of Doubt.',
    ],
    notableLoot: ['2x Blitzshot', '2x Blastshot'],
    bossIds: [],
  },
  {
    id: 'region-hall-of-doubt-watchmen',
    order: 3,
    name: 'Hall of Doubt & Hall of Watchmen',
    phase: 'Opening Wings',
    subAreas: ['Hall of Doubt', 'Hall of Watchmen'],
    summary:
      'A cave puzzle room that drops straight down into the Hall of Watchmen crossroads hub.',
    routeSteps: [
      'Hall of Doubt: Go west to pick up an Ether and press the 1st skull switch, which slides the blocking boulder out of the way.',
      'Head back east past the moved boulder and open the chest northeast of the 2nd switch for Mace of Zeus.',
      'Press the 2nd skull switch (slides the boulder back), grab the Dark Matter, then walk around the left side of the 2nd switch and drop down the one-way hole to the Hall of Watchmen.',
      'Hall of Watchmen: North leads to the All-Purpose Softener NPC, west enters Titan’s Grotto, and the east warp orb sends you to River of Souls B1.',
    ],
    puzzleNote:
      'The 5:00-minute Softener Sprint starts here after you inspect the Arena statue. Equip Oracle’s Read Ahead, Thief’s Sprint, and !Flee: grab the softener -> take the east warp orb -> River of Souls B1 -> Dungeon -> Entrance -> Arena -> examine the statue! (Battle pauses the clock; one guide lists 6:20, while most confirm 5:00.)',
    notableLoot: ['Mace of Zeus', 'Ether', 'Dark Matter'],
    bossIds: [],
  },
  {
    id: 'region-titans-grotto',
    order: 4,
    name: "Titan's Grotto",
    phase: 'Opening Wings',
    subAreas: ["Titan's Grotto B1", "Titan's Grotto B2"],
    summary:
      'A rushing waterfall cave west of the Hall of Watchmen where you must capture a live Behemoth to open the Arena.',
    routeSteps: [
      'Enter from the west side of the Hall of Watchmen and fight in the first room until you encounter a Behemoth.',
      'Take the side stairs down for an Elixir, then continue through to open the Vishnu Vest chest.',
      'Shortcut for later: taking the left warp orb in the Right Corridor drops you on upper Titan’s Grotto with Dark Matter and an Elixir — slide down the far-left waterfall to land back near the Hall of Watchmen for the Softener Sprint.',
    ],
    puzzleNote:
      'Mandatory !Catch step: Behemoth has 15,000 HP, so weaken it below 1,875 HP (or below 7,500 HP with a Kornago Gourd) and use Beastmaster’s !Catch. Put it to Sleep first — it counters damage with hard physical strikes and casts Meteor if killed!',
    notableLoot: ['Vishnu Vest', '2x Elixir', 'Dark Matter'],
    bossIds: [],
  },
  {
    id: 'region-river-of-souls',
    order: 5,
    name: 'River of Souls',
    phase: 'Opening Wings',
    subAreas: ['River of Souls B1', 'River of Souls B2', 'River of Souls B3'],
    summary:
      'A three-floor water-current maze hiding an upgraded Gil Turtle and the NPC who opens the central Arena door.',
    routeSteps: [
      'B1: Skip the 1st water staircase and take the 2nd for Iron Draft, then take the south stairs for Power Drink (the alternate B1 side branch also hides a Goliath Tonic). Drop down the hole to B2.',
      'B2: Grab Dark Matter and Turtle Shell on the west side. Go north to the row of 4 staircases and take the 2nd from the left to reach the Elixir island, then exit north and east to challenge Gil Turtle (cast Float before talking to it!).',
      'B3: Collect the Cottage to the east and Fuma Shuriken to the west, then speak to the northern NPC with your caught Behemoth to unlock the Central Arena Door. Backtrack via B2 -> B1 -> Dungeon -> Entrance.',
    ],
    puzzleNote:
      'At the row of 4 staircases on B2, always take the 2nd from the left to reach the Elixir island and the path toward Gil Turtle.',
    notableLoot: ['Grand Helm (Gil Turtle drop)', 'Iron Draft', 'Power Drink', 'Goliath Tonic', 'Dark Matter', 'Turtle Shell', 'Elixir', 'Cottage', 'Fuma Shuriken'],
    bossIds: ['boss-gil-turtle'],
  },
  {
    id: 'region-heart-of-ronka',
    order: 6,
    name: 'Heart of Ronka',
    phase: 'Mid-Temple',
    subAreas: ['Upper Treasure Room', 'Heart of Ronka B1', 'Heart of Ronka B2', 'Warp Zone'],
    summary:
      'Opens north and east of the Arena after defeating Grand Aevis. Houses a huge supply vault, a 5-chest heavy-stone puzzle, and 5 rotating chain lifts.',
    routeSteps: [
      'Sweep the Upper Treasure Room for Sorcerer’s Mantle plus Ethers, Fuma Shurikens, Dark Matter, Cottages, Blitzshots, Holy Waters, and a Phoenix Down.',
      'B1 East: Grab Kagenui at the eastern dead end.',
      'B1 West (5-Chest Heavy Stone Puzzle): Move the heavy stone from the center chest to Top-Left (NW) for Blastshot & Buckshot, then Bottom-Right (SE) for Hyper Wrist, and finally Bottom-Left (SW) to open the stairs to B2.',
      'B2 & Warp Zone: Grab the Cottage at the start and ride down to the Warp Zone. The northeast orb warps straight back to the Entrance. On the 5 rotating chain lifts to the south/east, ride the 2nd chain from the left into a hidden west passage for Apocalypse, then ride the 1st (leftmost) chain into its hidden west passage and climb north to Abyssal Falls.',
    ],
    puzzleNote:
      'One older walkthrough mistakenly writes "south-west" for the first stone chest — the true Blastshot/Buckshot chest is Top-Left (NW), Hyper Wrist is Bottom-Right (SE), and the B2 exit is Bottom-Left (SW).',
    notableLoot: ["Sorcerer's Mantle", 'Kagenui', 'Hyper Wrist', 'Apocalypse', '2x Fuma Shuriken', '2x Blitzshot', 'Blastshot', 'Buckshot', 'Dark Matter', '3x Cottage', '2x Ether'],
    bossIds: [],
  },
  {
    id: 'region-abyssal-falls',
    order: 7,
    name: 'Abyssal Falls',
    phase: 'Mid-Temple',
    subAreas: ['Abyssal Falls B1', 'Abyssal Falls B2', 'Abyssal Falls Treasure Room'],
    summary:
      'Deep waterfall caverns holding the Royal Crown, the sealed doorway to Dragon’s Lair, and a timed dash behind a rushing waterfall.',
    spoilerSummary:
      'Deep waterfall caverns holding the Royal Crown, the sealed doorway to Shinryu’s Lair, and a timed dash behind a rushing waterfall.',
    routeSteps: [
      'B1: Search east of the main waterfall for a Cottage and Royal Crown, then head down to B2.',
      'B2 East: Loot the side Treasure Room (2x Dark Matter, Turtle Shell, Water Scroll, Cottage). Note the magically sealed doorway nearby — it leads to Dragon’s Lair once unsealed from Tomb of Memory.',
      'B2 West: Grab the Coral Ring, then press the skull switch beside the waterfall to stop the water briefly and dash straight across into the Hall of Tranquility.',
    ],
    spoilerRouteSteps: [
      'B1: Search east of the main waterfall for a Cottage and Royal Crown, then head down to B2.',
      'B2 East: Loot the side Treasure Room (2x Dark Matter, Turtle Shell, Water Scroll, Cottage). Note the magically sealed doorway nearby — it leads to Shinryu’s Lair once unsealed from Tomb of Memory.',
      'B2 West: Grab the Coral Ring, then press the skull switch beside the waterfall to stop the water briefly and dash straight across into the Hall of Tranquility.',
    ],
    puzzleNote:
      'Equip Thief’s Sprint (or hold the Dash button) before hitting the B2 waterfall switch so you clear the stream before the water rushes back.',
    notableLoot: ['Royal Crown', 'Coral Ring', '2x Dark Matter', 'Turtle Shell', 'Water Scroll', '2x Cottage'],
    bossIds: [],
  },
  {
    id: 'region-hall-of-tranquility',
    order: 8,
    name: 'Hall of Tranquility',
    phase: 'Safe Hub',
    isSafeHub: true,
    subAreas: ['Hall of Tranquility'],
    summary:
      'A peaceful no-encounter safe room with a Save Point, the Longinus spear, and the NPC who starts the final story leg.',
    routeSteps: [
      'Heal up and save at the Save Point — no random enemies appear here.',
      'Open the northern chest for Longinus (doubles !Jump damage).',
      'Speak to the pale yellow-eyed NPC to receive the Jail Key, then backtrack via the Heart of Ronka Warp Zone (NE orb -> Entrance -> Left Door Dungeon) to unlock the middle cell and defeat Archeodemon.',
      'West leads into the optional Tomb of Memory; the south warp orb opens to Lethe Court as soon as Archeodemon is defeated.',
    ],
    notableLoot: ['Longinus', 'Jail Key (Key Item)'],
    bossIds: [],
  },
  {
    id: 'region-tomb-of-memory',
    order: 9,
    name: 'Tomb of Memory',
    phase: 'Optional Wing',
    isOptional: true,
    subAreas: ["Incubi's Path", "Decedent's Path", "Iniquity's Path", 'Throne Room'],
    summary:
      'An optional pyramid wing west of the Hall of Tranquility patrolled by six roaming Machine Superboss units and guarding the upgraded Mk.II superboss.',
    spoilerSummary:
      'An optional pyramid wing west of the Hall of Tranquility patrolled by six roaming Omega units and guarding Omega Mk.II.',
    routeSteps: [
      'Incubi’s Path: Dodge or defeat the 6 roaming Machine Superboss patrols (300,000 Gil and 600 ABP total if you beat all 6). Check hidden west/east walls for Ash and Elixir; the center chest holds Demon’s Rod once unlocked from Decedent’s Path.',
      'Decedent’s Path: Press the northern switch to remove the magical barrier sealing Dragon’s Lair back in Abyssal Falls B2. Flip the east/west switches to open side doors back to Incubi’s Path and Demon’s Rod.',
      'Iniquity’s Path: Follow hidden passages for 2x Dark Matter and Hero Cocktail (watch out for the floor pitfall), then drop down the hole into the Throne Room.',
      'Throne Room: Collect Ash, Blitzshot, and Holy Water, press all 3 wall switches to open the central doorway, and challenge Upgraded Machine Superboss (Mk.II).',
    ],
    spoilerRouteSteps: [
      'Incubi’s Path: Dodge or defeat the 6 roaming Omega patrols (300,000 Gil and 600 ABP total if you beat all 6). Check hidden west/east walls for Ash and Elixir; the center chest holds Demon’s Rod once unlocked from Decedent’s Path.',
      'Decedent’s Path: Press the northern switch to remove the magical barrier sealing Shinryu’s Lair back in Abyssal Falls B2. Flip the east/west switches to open side doors back to Incubi’s Path and Demon’s Rod.',
      'Iniquity’s Path: Follow hidden passages for 2x Dark Matter and Hero Cocktail (watch out for the floor pitfall), then drop down the hole into the Throne Room.',
      'Throne Room: Collect Ash, Blitzshot, and Holy Water, press all 3 wall switches to open the central doorway, and challenge Omega Mk.II.',
    ],
    puzzleNote:
      'You do not have to beat the Throne Room superboss to open Dragon’s Lair — flipping the northern switch in Decedent’s Path is enough!',
    spoilerPuzzleNote:
      'You do not have to beat Omega Mk.II to open Shinryu’s Lair — flipping the northern switch in Decedent’s Path is enough!',
    notableLoot: ["Demon's Rod", 'Force Shield (boss drop)', '2x Ash', 'Elixir', '2x Dark Matter', 'Hero Cocktail', 'Blitzshot', 'Holy Water'],
    bossIds: ['boss-machine-mk2'],
  },
  {
    id: 'region-dragons-lair',
    order: 10,
    name: "Dragon's Lair & Roost",
    spoilerName: "Shinryu's Lair & Shinryu's Roost",
    phase: 'Optional Wing',
    isOptional: true,
    subAreas: ['Entryway', 'Lair Treasure Room', "Dragon's Roost"],
    spoilerSubAreas: ['Entryway', 'Lair Treasure Room', "Shinryu's Roost"],
    summary:
      'An optional lava-filled cavern east of Abyssal Falls B2 (unsealed by the Decedent’s Path switch) housing an extra Ribbon, Maximillian, and the Ultima Weapon chest.',
    routeSteps: [
      'Cast Float or equip Geomancer’s Light Step so the lava floors deal zero damage.',
      'Flip switches in the Entryway and Lair Treasure Room to shift the stone bridges and claim a bonus Ribbon, Maximillian, 2x Elixir, Blastshot, 2x Blitzshot, 2x Ash, Phoenix Down, 2x Flame Scroll, and Lightning Scroll.',
      'Follow the lava channel north into the Roost and open the lone treasure chest — just like the original Void dragon, opening the chest triggers the Upgraded Dragon Superboss!',
    ],
    spoilerRouteSteps: [
      'Cast Float or equip Geomancer’s Light Step so the lava floors deal zero damage.',
      'Flip switches in the Entryway and Lair Treasure Room to shift the stone bridges and claim a bonus Ribbon, Maximillian, 2x Elixir, Blastshot, 2x Blitzshot, 2x Ash, Phoenix Down, 2x Flame Scroll, and Lightning Scroll.',
      'Follow the lava channel north into Shinryu’s Roost and open the lone treasure chest — just like original Shinryu, opening the chest triggers Neo Shinryu!',
    ],
    notableLoot: ['Ultima Weapon (post-boss chest)', 'Maximillian', 'Ribbon', '2x Elixir', 'Blastshot', '2x Blitzshot', '2x Ash', '2x Flame Scroll', 'Lightning Scroll'],
    bossIds: ['boss-dragon-neo'],
  },
  {
    id: 'region-lethe-court',
    order: 11,
    name: 'Lethe Court',
    phase: 'Final Wing',
    subAreas: ['The Shadowed Gate', 'Stairs of Destiny', 'The Void'],
    summary:
      'The final story wing of the Sealed Temple, reached through the south warp orb in the Hall of Tranquility after defeating Archeodemon.',
    routeSteps: [
      'The Shadowed Gate: Grab Mutsunokami (50% critical katana!) and an Elixir, then chain through the warp orbs toward the upper stairs.',
      'Stairs of Destiny: Take the east staircase for Robe of Lords, then step onto the sparkle on the west staircase to battle Guardian (+ 2x Launcher & Wave Cannon).',
      'The Void: No random encounters appear on this final stretch. Heal, equip 4x Ribbon + 4x Angel Ring, and climb to face the Ancient Void Sovereign.',
    ],
    spoilerRouteSteps: [
      'The Shadowed Gate: Grab Mutsunokami (50% critical katana!) and an Elixir, then chain through the warp orbs toward the upper stairs.',
      'Stairs of Destiny: Take the east staircase for Robe of Lords, then step onto the sparkle on the west staircase to battle Guardian (+ 2x Launcher & Wave Cannon).',
      'The Void: No random encounters appear on this final stretch. Heal, equip 4x Ribbon + 4x Angel Ring, and climb to face Enuo.',
    ],
    notableLoot: ['Mutsunokami', 'Robe of Lords', 'Elixir', 'Crystal Orb (Guardian drop)', 'Bone Mail (Phase 2 rare steal)'],
    bossIds: ['boss-guardian', 'boss-void-sovereign'],
  },
];

export const SEALED_TEMPLE_EXCLUSIVE_GEAR: readonly SealedTempleGearItem[] = [
  // Weapons (10)
  {
    id: 'gear-ultima-weapon',
    name: 'Ultima Weapon',
    category: 'weapon',
    itemType: 'Sword',
    primaryStat: 'ATK 180 (177 weapon + 3 base)',
    bonusStats: 'STR +2, AGI +2, STA +2',
    specialEffect: 'Strongest sword in the game; works with Spellblade, Two-Handed, and !Throw.',
    location: "Dragon's Lair — chest unlocked after defeating Upgraded Dragon Superboss",
    spoilerLocation: "Shinryu's Lair — chest unlocked after defeating Neo Shinryu",
  },
  {
    id: 'gear-apocalypse',
    name: 'Apocalypse',
    category: 'weapon',
    itemType: 'Knight Sword',
    primaryStat: 'ATK 145 (142 in some item lists)',
    bonusStats: 'STR +3, STA +3',
    specialEffect: 'Works with Spellblade and Two-Handed; top non-superboss Knight Sword.',
    location: 'Heart of Ronka B2 — Warp Zone, 2nd chain lift from left, hidden west passage',
    caveat:
      'Guide conflict: battle data lists ATK 145 with STR +3 and STA +3, while two older item lists record 139 raw (142 total) without stat bonuses.',
  },
  {
    id: 'gear-mutsunokami',
    name: 'Mutsunokami',
    category: 'weapon',
    itemType: 'Katana',
    primaryStat: 'ATK 142 (139 weapon + 3 base)',
    bonusStats: '50% Critical Hit rate',
    specialEffect: 'Huge 50% critical rate; works with Two-Handed and !Throw; Samurai only.',
    location: 'Lethe Court — The Shadowed Gate chest',
  },
  {
    id: 'gear-earthbreaker',
    name: 'Earthbreaker',
    category: 'weapon',
    itemType: 'Axe',
    primaryStat: 'ATK 133 (130 weapon + 3 base) · Hit 80%',
    bonusStats: 'STR +5, STA +5, AGI -5, MAG -5',
    specialEffect: 'Strongest axe; works with Two-Handed; Berserker and Gladiator.',
    location: 'Rare Steal from Ironclad (Heart of Ronka / Lethe Court) — NOT in a chest!',
  },
  {
    id: 'gear-longinus',
    name: 'Longinus',
    category: 'weapon',
    itemType: 'Spear',
    primaryStat: 'ATK 132 (129 weapon + 3 base)',
    bonusStats: 'STR +2',
    specialEffect: 'Doubles !Jump damage multiplier; equippable by Dragoon and Gladiator.',
    location: 'Hall of Tranquility — northern chest',
  },
  {
    id: 'gear-fairys-bow',
    name: "Fairy's Bow",
    category: 'weapon',
    itemType: 'Bow',
    primaryStat: 'ATK 130 · Hit 100%',
    bonusStats: 'Aerial bonus · Two-Handed only',
    specialEffect: '12% chance to inflict Confuse on hit; full damage from the Back Row.',
    location: 'Guaranteed drop from Grand Aevis (Sealed Temple — Arena)',
  },
  {
    id: 'gear-kagenui',
    name: 'Kagenui',
    category: 'weapon',
    itemType: 'Ninja Blade',
    primaryStat: 'ATK 126 (123 weapon + 3 base)',
    bonusStats: 'AGI +3',
    specialEffect: '20% chance to inflict Stop on hit; works with Spellblade; Ninja only.',
    location: 'Heart of Ronka B1 — eastern dead-end chest',
  },
  {
    id: 'gear-gladius',
    name: 'Gladius',
    category: 'weapon',
    itemType: 'Knife',
    primaryStat: 'ATK 118 (115 weapon + 3 base)',
    bonusStats: 'AGI +2',
    specialEffect: 'Holy element; works with Spellblade; equippable by most jobs except Monk, White Mage, and Oracle.',
    location: 'Sealed Temple — Arena (hidden passage east of the statue room)',
  },
  {
    id: 'gear-mace-of-zeus',
    name: 'Mace of Zeus',
    category: 'weapon',
    itemType: 'Staff / Mace',
    primaryStat: 'ATK 78 (75 weapon + 3 base) · Hit 90%',
    bonusStats: 'MAG +3',
    specialEffect: 'Uses the Flail damage formula; full Back Row damage; Two-Handed OK (does not boost Holy).',
    location: 'Hall of Doubt — chest northeast of the 2nd skull switch',
  },
  {
    id: 'gear-demons-rod',
    name: "Demon's Rod",
    category: 'weapon',
    itemType: 'Rod',
    primaryStat: 'ATK 55 · Hit 90%',
    bonusStats: 'Poison element',
    specialEffect: '16% chance to trigger Instant Death on hit; full damage from the Back Row.',
    location: "Tomb of Memory — Incubi's Path center chest (opened by Decedent's Path switch)",
  },

  // Shields, Armor, Helms, Accessories & Trophy (11)
  {
    id: 'gear-force-shield',
    name: 'Force Shield',
    category: 'shield',
    itemType: 'Shield',
    primaryStat: 'DEF 15 · M.DEF 0 · EVA 10%',
    bonusStats: 'AGI -5 · Weight 15',
    specialEffect: 'Nullifies ALL 8 elements (including Holy and Almagest!).',
    location: 'Guaranteed drop from Upgraded Machine Superboss (Mk.II) in Tomb of Memory',
    spoilerLocation: 'Guaranteed drop from Omega Mk.II in Tomb of Memory',
  },
  {
    id: 'gear-maximillian',
    name: 'Maximillian',
    category: 'armor',
    itemType: 'Heavy Armor',
    primaryStat: 'DEF 27 · M.DEF 5',
    bonusStats: 'STA +2 · Weight 9',
    specialEffect: 'Highest pure Defense heavy armor without Bone Mail’s Undead drawback.',
    location: "Dragon's Lair — Treasure Room chest",
    spoilerLocation: "Shinryu's Lair — Treasure Room chest",
  },
  {
    id: 'gear-vishnu-vest',
    name: 'Vishnu Vest',
    category: 'armor',
    itemType: 'Light Armor',
    primaryStat: 'DEF 20 · M.DEF 8 · M.EVA 5%',
    bonusStats: 'Weight 3',
    specialEffect: 'Halves Fire, Ice, and Lightning damage.',
    location: "Titan's Grotto B1 — chest",
  },
  {
    id: 'gear-robe-of-lords',
    name: 'Robe of Lords',
    category: 'armor',
    itemType: 'Robe',
    primaryStat: 'DEF 18 · M.DEF 22 · M.EVA 24%',
    bonusStats: 'MAG +1 · Weight 2',
    specialEffect: 'Strongest pure defensive robe stats in the game (no elemental boost).',
    location: 'Lethe Court — Stairs of Destiny (east staircase chest)',
  },
  {
    id: 'gear-grand-helm',
    name: 'Grand Helm',
    category: 'helm',
    itemType: 'Heavy Helm',
    primaryStat: 'DEF 18 · M.DEF 2',
    bonusStats: 'Weight 6',
    specialEffect: 'Highest pure Defense heavy helmet (no status immunities; also called Grand Helmet).',
    location: 'Guaranteed drop from Gil Turtle (River of Souls B2)',
  },
  {
    id: 'gear-royal-crown',
    name: 'Royal Crown',
    category: 'helm',
    itemType: 'Light Helm',
    primaryStat: 'DEF 13 · M.DEF 13 · EVA 5% · M.EVA 10%',
    bonusStats: 'AGI +1, MAG +1 · Weight 8',
    specialEffect: 'Equippable by every single job class.',
    location: 'Abyssal Falls B1 — chest east of the main waterfall',
  },
  {
    id: 'gear-hyper-wrist',
    name: 'Hyper Wrist',
    category: 'accessory',
    itemType: 'Accessory',
    primaryStat: 'DEF 3 · Weight 0',
    bonusStats: 'STR +5, Attack +10',
    specialEffect: 'Boosts physical hits and Goblin Punch with +5 STR and +10 Attack.',
    location: 'Heart of Ronka B1 — heavy-stone puzzle southeast door',
    caveat:
      'Guide conflict: battle data says Attack +10 skips Rods and Harps, whereas one item list claims it also adds +10 to Power Staff, Healing Staff, Rune Bow, and Wonder Wand.',
  },
  {
    id: 'gear-sorcerers-mantle',
    name: "Sorcerer's Mantle",
    category: 'accessory',
    itemType: 'Accessory',
    primaryStat: 'EVA 10% · M.EVA 20%',
    bonusStats: 'Weight 1',
    specialEffect: 'Halves damage from all 8 elements while adding solid Evasion and Magic Evasion.',
    location: 'Heart of Ronka — Upper Treasure Room (south chest)',
    caveat:
      'Guide conflict: one item list says it nullifies all elements, while battle data confirms it halves all 8 elements.',
  },
  {
    id: 'gear-chaos-orb',
    name: 'Chaos Orb',
    category: 'accessory',
    itemType: 'Accessory',
    primaryStat: 'M.DEF 8 · M.EVA 10%',
    bonusStats: 'Weight 1',
    specialEffect: 'Boosts Fire, Ice, and Lightning magic; inflicts Sap (which becomes permanent Regen on Undead wearers like Necromancer!).',
    location: 'Guaranteed drop from Archeodemon (Sealed Temple — Dungeon middle cell)',
  },
  {
    id: 'gear-crystal-orb',
    name: 'Crystal Orb',
    category: 'accessory',
    itemType: 'Accessory',
    primaryStat: 'M.DEF 20 · M.EVA 12%',
    bonusStats: 'MAG +5 · Weight 1',
    specialEffect: 'Big +5 Magic and +20 Magic Defense boost for casters.',
    location: 'Guaranteed drop from Guardian (Lethe Court — Stairs of Destiny)',
  },
  {
    id: 'gear-medal-of-smiting',
    name: 'Medal of Smiting',
    category: 'trophy',
    itemType: 'Key Item (Trophy)',
    primaryStat: 'Trophy',
    bonusStats: 'Title: "Smiter of Evil"',
    specialEffect: 'Purely cosmetic proof of clearing all 30 Cloister bosses; no battle effect.',
    location: 'Entrance cavern NPC after clearing all 6 Waves of the Cloister of the Dead',
  },
];

export const SEALED_TEMPLE_BOSSES: readonly SealedTempleBoss[] = [
  {
    id: 'boss-gil-turtle',
    bestiaryNo: '#282',
    name: 'Gil Turtle (Upgraded)',
    location: 'River of Souls B2',
    optional: true,
    level: 57,
    hp: '40,000',
    mp: '8,000',
    speed: '70',
    defense: '50',
    magicDefense: '60',
    evasion: '50%',
    magicEvasion: '60%',
    enemyTypes: ['Undead', 'Heavy'],
    weaknesses: ['Ice'],
    absorbs: ['Fire', 'Lightning', 'Poison', 'Earth', 'Wind', 'Water'],
    immunities: ['Holy'],
    steal: 'None',
    drop: 'Grand Helm (100% in River of Souls)',
    phasesAndCounters: [
      'Starts the fight with Protect and Shell active.',
      'Counters every HP hit with 2x Turtle, which can inflict Old, Poison, Darkness, Paralyze, Confuse, and Sap.',
      'Casts Earthquake immediately upon dying — fatal without Float!',
    ],
    winningSetups: [
      'Cast Float (or Mighty Guard) before attacking so the final Earthquake misses completely.',
      'Strip Protect and Shell using Dispel or Judgement Staff.',
      'Dual-Wield Blizzaga Spellblade + !Rapid Fire ends the fight in one or two turns.',
    ],
    statNote:
      'Shares Bestiary #282 with the World 2 Gil Turtle (32,768 HP / DEF 40), while this River of Souls fight uses the upgraded 40,000 HP / DEF 50 stats and drops Grand Helm.',
  },
  {
    id: 'boss-grand-aevis',
    bestiaryNo: '#315',
    name: 'Grand Aevis',
    location: 'Sealed Temple — Arena',
    optional: false,
    level: 97,
    hp: '42,000',
    mp: '20,000',
    speed: '88',
    defense: '60',
    magicDefense: '40',
    evasion: '30%',
    magicEvasion: '20% (0% in some guides)',
    enemyTypes: ['Heavy', 'Aevis'],
    weaknesses: [],
    absorbs: ['Fire', 'Ice', 'Lightning', 'Wind'],
    immunities: ['Standard status ailments', 'Always Float'],
    steal: 'Cottage (rare)',
    drop: "Fairy's Bow (100%)",
    rewardNote: 'Opens the northern exit from the Arena into the Heart of Ronka.',
    addsSummary:
      '2x Dark Elemental (Lv. 74, 5,500 HP each, DEF 70, M.DEF 0, Speed 60). These paired elementals have NO elemental weakness, cast White Wind and Aeroga, Self-Destruct if left alone, and are revived to full HP whenever Grand Aevis takes damage while alone.',
    phasesAndCounters: [
      'Loops Breath Wing / Zombie Powder / Blaster -> Maelstrom / Poison Breath / Wing Attack -> Zombie Breath / Zombie Powder / Evil Eye -> Breath Wing.',
      'Counters damage with Paraclete if any party member is KO’d.',
      'Revives both Dark Elementals if struck while alone, so burst it down quickly once the adds fall.',
    ],
    winningSetups: [
      'Equip 4x Ribbon + 4x Angel Ring to completely stop Zombie Powder, Zombie Breath, and Evil Eye.',
      'Open with Masamune for instant Mighty Guard + Hastega (or Slow Cannon).',
      'Wipe both Dark Elementals with Bahamut or Syldra, then burst Grand Aevis in one turn with non-elemental !Rapid Fire + Flare Spellblade, Dualcast Flare/Holy, or Aevis Killer (guaranteed critical hits vs. Aevis from the Back Row).',
    ],
    statNote: 'Battle data records 20% Magic Evasion; one walkthrough table lists 0%.',
  },
  {
    id: 'boss-archeodemon',
    bestiaryNo: '#316',
    name: 'Archeodemon',
    location: 'Sealed Temple — Dungeon (Middle Cell; needs Jail Key)',
    optional: false,
    level: 17,
    hp: '50,000',
    mp: '62,000',
    speed: '80',
    defense: '80 (40 in Bestiary)',
    magicDefense: '0',
    evasion: '0%',
    magicEvasion: '0%',
    enemyTypes: ['Heavy', 'Magic Beast', 'Undead'],
    weaknesses: [],
    absorbs: ['Fire', 'Ice', 'Lightning', 'Poison', 'Holy', 'Earth', 'Wind', 'Water'],
    immunities: ['Always Protect'],
    steal: 'Phoenix Down (rare)',
    drop: 'Chaos Orb (100%)',
    rewardNote: 'Unseals the south warp orb in the Hall of Tranquility leading to Lethe Court.',
    phasesAndCounters: [
      'Counters ANY non-magic attack by casting Death on itself — healing all 50,000 HP because it is Undead!',
      'Counters magic hits outside its Focusing Power window with Curse or ???? (which can one-shot).',
      'Opens with Drain Touch -> Flare -> "Focusing Power" -> 2 idle turns -> Mega Flare or Giga Flare.',
      'Below 20,000 HP: adds Flare, Holy, Meteor, Hurricane, Death, and Drain Touch, and shortens Focusing Power to 1 idle turn before Giga Flare / Mega Flare.',
    ],
    winningSetups: [
      'Do NOT use physical attacks or elemental weapons (leave Excalibur, Gladius, and Holy Lance unequipped).',
      'Exploit its 0 Magic Defense with Quick + Dualcast Meteor — non-elemental multi-hit magic shreds it before Giga Flare lands.',
      'Wear Gold Hairpins, Ribbons, and high-Magic-Evasion robes with Mighty Guard / Shell up.',
    ],
    statNote:
      'Yes, Level 17 is intentional! Battle data lists DEF 80 (with Always Protect), while the in-game Bestiary displays DEF 40.',
  },
  {
    id: 'boss-guardian',
    bestiaryNo: '#317–#320',
    name: 'Guardian (+ 2x Launcher & Wave Cannon)',
    location: 'Lethe Court — Stairs of Destiny',
    optional: false,
    level: 97,
    hp: '55,000 (Launchers 20,000 each · Wave Cannon 22,000)',
    mp: '60,000',
    speed: '98 (armored) / 78 (exposed)',
    defense: '40',
    magicDefense: '10 (Wave Cannon 0)',
    evasion: '0%',
    magicEvasion: '10% (0% in some guides)',
    enemyTypes: ['Heavy'],
    weaknesses: [],
    absorbs: ['Lightning (all 4 parts)'],
    immunities: ['All status ailments including Slow and Stop'],
    steal: 'Blitzshot (Guardian & Wave Cannon) · Blastshot (Launchers)',
    drop: 'Crystal Orb (100%)',
    rewardNote: 'Clears the Stairs of Destiny so you can climb into Lethe Court — The Void.',
    addsSummary:
      '#318 Top Launcher (20,000 HP: Valiant Attack, Missile, Rocket Punch, Rainbow Wind), #319 Bottom Launcher (20,000 HP: Valiant Attack, Missile, Mustard Bomb, Flash), #320 Wave Cannon (22,000 HP: 7-line countdown to Double Wave Cannon for 100% Max HP + Sap).',
    phasesAndCounters: [
      'Guardian is completely invulnerable until BOTH Launchers are destroyed.',
      'Wave Cannon counts down from ONLINE through 128% CAPACITY to FIRING, then fires Double Wave Cannon (wipes the party unless someone is airborne with !Jump).',
      'Once exposed, Guardian cycles Delta Attack -> Graviga -> Encircle / Off-Guard / Reverse Polarity -> Atomic Ray / Electrocute, then announces "The armor has been completely restored," reviving all parts and turning invulnerable again.',
    ],
    winningSetups: [
      'Burn down Wave Cannon first (0 M.DEF!), or keep a Dragoon in the air with !Jump whenever it hits "128% CAPACITY."',
      'Destroy both Launchers with Dualcast Bahamut/Holy or Quick + Flare Spellblade.',
      'Unleash !Rapid Fire + Flare Spellblade on Guardian before it restores its armor.',
    ],
  },
  {
    id: 'boss-machine-mk2',
    bestiaryNo: '#321',
    name: 'Upgraded Machine Superboss (Mk.II)',
    spoilerName: 'Omega Mk.II',
    location: 'Tomb of Memory — Throne Room',
    optional: true,
    level: 97,
    hp: '65,000',
    mp: '60,000',
    speed: '90',
    defense: '200',
    magicDefense: '200',
    evasion: '100%',
    magicEvasion: '100% (0% in some guides)',
    enemyTypes: ['Heavy'],
    weaknesses: ['Shifting: Lightning, Ice, or Fire via Barrier Change'],
    absorbs: ['All 7 elements not currently chosen as its weakness'],
    immunities: ['Always Reflect', 'Always Shell', 'Cannot evade Bard Songs'],
    steal: 'Elixir (rare)',
    drop: 'Force Shield (100%)',
    phasesAndCounters: [
      'Opens with Barrier Change, randomly choosing Lightning, Ice, or Fire as its sole weakness while absorbing the other 7 elements.',
      'Striking its active weakness triggers another Barrier Change (it can roll the same element again).',
      'Anti-Rapid-Fire Counter: using !Rapid Fire without finishing it can trigger up to two counters (Full Heal / Remedy or Encircle).',
      'General HP damage triggers double counters (Rocket Punch, Mustard Bomb, Encircle). Main turns loop Atomic Ray, Delta Attack, Blaster, Wave Cannon, Rainbow Wind, Flame Thrower, Maelstrom, Earthquake, and Search.',
    ],
    winningSetups: [
      'Elemental Burst Setup: Equip Flame Rings + Ribbons + Float (Flame Rings absorb Atomic Ray and Flame Thrower while allowing Curaga and Mighty Guard). Check its active weakness with !Analyze or Libra bounced off a Reflected ally, charge matching Firaga/Blizzaga/Thundaga Spellblade on a Dual-Wield Freelancer, and fire !Rapid Fire; re-scan if its barrier changes.',
      'Romeo’s Ballad Song Lock: Because it cannot evade Bard Songs, alternate two Hasted Bards wearing Hermes’ Sandals singing Romeo’s Ballad (stagger timers so Stop never lapses) while two attackers line up matching Spellblade + !Rapid Fire.',
    ],
    statNote: 'Battle data lists 100% Magic Evasion while some guides display 0%; Bard Songs always bypass evasion.',
  },
  {
    id: 'boss-dragon-neo',
    bestiaryNo: '#322',
    name: 'Upgraded Dragon Superboss',
    spoilerName: 'Neo Shinryu',
    location: "Dragon's Lair — Dragon's Roost",
    spoilerLocation: "Shinryu's Lair — Shinryu's Roost",
    optional: true,
    level: 97,
    hp: '65,000',
    mp: '60,000',
    speed: '95',
    defense: '100',
    magicDefense: '100',
    evasion: '20%',
    magicEvasion: '120% (0% in some guides)',
    enemyTypes: ['Heavy', 'Dragon'],
    weaknesses: [],
    absorbs: ['Holy'],
    immunities: ['Standard status ailments'],
    steal: 'Elixir (rare)',
    drop: 'None',
    rewardNote: 'Unlocks the post-battle chest containing Ultima Weapon (ATK 180).',
    phasesAndCounters: [
      '4-Slot False Image Gimmick: the field holds 2 invisible dummy targets, 1 permanently invulnerable attacker, and 1 targetable body that toggles False Image / Invulnerable ON and OFF every turn. Random-target moves (!Rapid Fire, Meteor) only hit about 12.5% of the time!',
      '!Rapid Fire triggers Zombie Powder / Doom counters; normal HP hits can counter with White Hole.',
      'Opens with Mighty Guard (Protect + Shell + Haste — strip immediately with Dispel or Judgement Staff!).',
      'Phase 1 loops Maelstrom, Ice Storm/Blaze, Zombie Breath, Earthquake/Lightning, double physicals, Poison Breath/Breath Wing, Curse, and Tidal Wave/Almagest.',
      'Below 15,000 HP: casts Mute once, then unleashes fast 2-hit and 3-hit critical flurries.',
      'Death Counter: fires Giga Flare immediately followed by Meteor when its HP hits 0!',
    ],
    winningSetups: [
      'D.E.A.T.H. (Dragoon Burst): Run 4 Freelancers with Dual-Wield 2x Dragon Lance, !Jump, !Time 6, Hermes’ Sandals, and Ribbons. Strip Mighty Guard with Judgement Staff, then cast Quick -> !Jump (since the boss takes no turns during Quick, all hits connect together, and keeping 1 Dragoon airborne guarantees survival through Giga Flare -> Meteor).',
      'C.O.W.E.R. (Chemist Turtle): Wear Coral Rings (absorb Tidal Wave), Ribbons, Force Shield on your !Time/!Mix anchor, Ice Shields on the rest (absorb Ice Storm & Blaze), and Mirage Vests. Stack Mighty Guard (Float blocks Earthquake) + Mix: Goliath Tonic (doubles Max HP even through KO) + Mix: Dragon Shield + Mix: Dragon’s Kiss (Dragon type grants immunity to Maelstrom!), then chip down safely with Quick + Apollo’s Harp or Dragon Lance attacks.',
    ],
    statNote:
      'Battle data lists 120% Magic Evasion while some guides display 0%. Bestiary #322 prints MAG 8 from the targetable body, while its hidden attacker body casts with MAG 180.',
  },
  {
    id: 'boss-void-sovereign',
    bestiaryNo: '#323',
    name: 'Ancient Void Sovereign',
    spoilerName: 'Enuo',
    location: 'Lethe Court — The Void',
    optional: false,
    level: 97,
    hp: '60,000 (Phase 1) + 60,000 (Phase 2) = 120,000 total',
    mp: '65,000',
    speed: '65 (Phase 1) / 76 (Phase 2)',
    defense: '100',
    magicDefense: '30',
    evasion: '20%',
    magicEvasion: '120%',
    enemyTypes: ['Heavy'],
    weaknesses: [],
    absorbs: [],
    immunities: ['HP Scan, Control, Catch, standard statuses (Phase 2 adds Slow/Stop immunity and permanent Protect & Shell)'],
    steal: 'Bone Mail (Phase 2 rare steal; Phase 1 has none)',
    drop: 'None',
    rewardNote: 'Awards the Necromancer Crystal Shard and permanently unlocks the Cloister of the Dead.',
    addsSummary:
      'Phase 1 includes 2 permanently invulnerable hands that soak 2/3 of random-target attacks: Right Hand buffs the boss (Protect, Regen, Haste, Shell) and casts Poison/Osmose/Graviga/Slowga/Berserk/White Hole; Left Hand vibrates before casting Grand Cross or Giga Flare. Both hands vanish in Phase 2.',
    phasesAndCounters: [
      'Phase 1 cycles Firaga/Blizzaga/Thundaga -> Aeroga/Aqua Breath/Bio -> Flare/Holy/Meteor -> Drain Touch/Deep Freeze/Meltdown.',
      'Phase 2 ("The power of the Void is increasing!") starts with un-dispellable Protect and Shell and opens with a double turn (Dimension Zero / Meteor / Almagest + Dimension Zero / White Hole / Maelstrom).',
      'Phase 2 adds Flare/Holy/Delta Attack, Almagest/Grand Cross, L3 Flare / L4 Graviga / L5 Death, and Dimension Zero (pierces Defense, 100% hit, adds Sap).',
      'Phase 2 alternating counters: odd HP hits trigger Reaper’s Sword or Hurricane; even HP hits trigger White Hole or Danse Macabre (Zombie!).',
    ],
    winningSetups: [
      'Bring 4 Freelancers (not Mimes — Mimes cannot wear Ribbons!) all wearing Ribbon + Angel Ring to completely block Reaper’s Sword, White Hole, and Danse Macabre Zombie.',
      'Phase 1: Cast Mighty Guard and Hastega (before Carbuncle, since Reflect blocks Mighty Guard!), land Slow Cannon, and use targeted Dualcast Holy (boosted by Sage’s Staff / Rune Chime), Flare, or targeted Flare Spellblade strikes so the invulnerable hands do not soak your hits.',
      'Phase 2: Once both hands disappear, switch to !Rapid Fire + Flare Spellblade (highest damage through permanent Protect/Shell), backed up by Mix: Goliath Tonic, Needle Cannon (3,000 fixed damage), and prime-numbered levels to dodge L3/L4/L5 spells.',
    ],
    statNote: 'Bestiary #323 shows "?" for every stat. Slow Cannon works in Phase 1, but Phase 2 is immune to Slow and Stop.',
  },
];

export const FINISHER_ODDS_TABLE: readonly FinisherOddsRow[] = [
  { jobLevel: 'Lv. 0', missChance: '37.5% (6/16)', critChance: '37.5% (6/16)', elemental9999Chance: '25% (4/16)' },
  { jobLevel: 'Lv. 1', missChance: '31.25% (5/16)', critChance: '37.5% (6/16)', elemental9999Chance: '31.25% (5/16)' },
  { jobLevel: 'Lv. 2', missChance: '31.25% (5/16)', critChance: '31.25% (5/16)', elemental9999Chance: '37.5% (6/16)' },
  { jobLevel: 'Lv. 3', missChance: '31.25% (5/16)', critChance: '25% (4/16)', elemental9999Chance: '43.75% (7/16)' },
  { jobLevel: 'Lv. 4 (Mastered)', missChance: '25% (4/16)', critChance: '25% (4/16)', elemental9999Chance: '50% (8/16)' },
];

export const FINISHER_CRYSTAL_ELEMENTS: readonly FinisherCrystalElement[] = [
  { hero: 'Bartz', element: 'Wind' },
  { hero: 'Lenna', element: 'Water' },
  { hero: 'Faris', element: 'Fire' },
  { hero: '4th Hero', spoilerHero: 'Krile', element: 'Earth' },
];

export const COMBINE_RECIPE_FAMILIES: readonly CombineRecipeFamily[] = [
  {
    id: 'combine-gold-needle',
    catalyst: 'Gold Needle',
    shotName: 'Needle Shot',
    shotPower: 'Fixed 1,000',
    burstName: 'Needle Burst',
    burstPower: 'Fixed 2,000',
    cannonName: 'Needle Cannon',
    cannonPower: 'Fixed 3,000',
    effect: 'Fixed unblockable all-enemy damage (1,000 / 2,000 / 3,000) — great against high-Defense foes like Jackanapes and Dragon Flowers.',
  },
  {
    id: 'combine-fuma-shuriken',
    catalyst: 'Fuma Shuriken',
    shotName: 'Killer Shot',
    shotPower: '80',
    burstName: 'Killer Burst',
    burstPower: '170',
    cannonName: 'Killer Cannon',
    cannonPower: '215',
    effect: 'Non-elemental all-enemy blast with bonus damage against Human-type enemies.',
  },
  {
    id: 'combine-dragon-fang',
    catalyst: 'Dragon Fang',
    shotName: 'Dragon Shot',
    shotPower: '80',
    burstName: 'Dragon Burst',
    burstPower: '170',
    cannonName: 'Dragon Cannon',
    cannonPower: '215',
    effect: 'Non-elemental all-enemy blast with bonus damage against Dragon-type enemies.',
  },
  {
    id: 'combine-flame-scroll',
    catalyst: 'Flame Scroll',
    shotName: 'Flame Shot',
    shotPower: '80',
    burstName: 'Flame Burst',
    burstPower: '170',
    cannonName: 'Flame Cannon',
    cannonPower: '220',
    effect: 'Fire-elemental all-enemy damage (boostable with Fire-boosting gear).',
  },
  {
    id: 'combine-lightning-scroll',
    catalyst: 'Lightning Scroll',
    shotName: 'Spark Shot',
    shotPower: '80',
    burstName: 'Spark Burst',
    burstPower: '170',
    cannonName: 'Spark Cannon',
    cannonPower: '220',
    effect: 'Lightning-elemental all-enemy damage (boostable with Lightning-boosting gear).',
  },
  {
    id: 'combine-water-scroll',
    catalyst: 'Water Scroll',
    shotName: 'Water Shot',
    shotPower: '80',
    burstName: 'Water Burst',
    burstPower: '170',
    cannonName: 'Water Cannon',
    cannonPower: '220',
    effect: 'Water-elemental all-enemy damage.',
  },
  {
    id: 'combine-goliath-tonic',
    catalyst: 'Goliath Tonic',
    shotName: 'Quake Shot',
    shotPower: '80',
    burstName: 'Quake Burst',
    burstPower: '170',
    cannonName: 'Quake Cannon',
    cannonPower: '215',
    effect: 'Earth-elemental all-enemy damage (misses floating targets).',
  },
  {
    id: 'combine-hero-cocktail',
    catalyst: 'Hero Cocktail',
    shotName: 'Divine Shot',
    shotPower: '85',
    burstName: 'Divine Burst',
    burstPower: '175',
    cannonName: 'Divine Cannon',
    cannonPower: '225',
    effect: 'Holy-elemental all-enemy damage (highest elemental Combine power; boostable with Rune Chime / Sage’s Staff).',
  },
  {
    id: 'combine-shuriken',
    catalyst: 'Shuriken',
    shotName: 'Normal Shot',
    shotPower: '80',
    burstName: 'Normal Burst',
    burstPower: '160',
    cannonName: 'Normal Cannon',
    cannonPower: '210',
    effect: 'Plain non-elemental all-enemy damage.',
  },
  {
    id: 'combine-ash',
    catalyst: 'Ash',
    shotName: 'Dark Shot',
    shotPower: '70',
    burstName: 'Dark Burst',
    burstPower: '160',
    cannonName: 'Dark Cannon',
    cannonPower: '200',
    effect: 'All-enemy damage plus Darkness (Blind) at 75% base chance.',
  },
  {
    id: 'combine-mallet',
    catalyst: 'Mallet',
    shotName: 'Mini Shot',
    shotPower: '40',
    burstName: 'Mini Burst',
    burstPower: '135',
    cannonName: 'Mini Cannon',
    cannonPower: '175',
    effect: 'All-enemy damage plus Mini status at 75% base chance.',
  },
  {
    id: 'combine-power-drink',
    catalyst: 'Power Drink',
    shotName: 'Power Shot',
    shotPower: '65',
    burstName: 'Power Burst',
    burstPower: '160',
    cannonName: 'Power Cannon',
    cannonPower: '200',
    effect: 'All-enemy damage plus Berserk at 75% base chance.',
  },
  {
    id: 'combine-speed-shake',
    catalyst: 'Speed Shake',
    shotName: 'Silver Shot',
    shotPower: '65',
    burstName: 'Silver Burst',
    burstPower: '160',
    cannonName: 'Silver Cannon',
    cannonPower: '200',
    effect: 'All-enemy damage plus Old status at 75% base chance.',
  },
  {
    id: 'combine-turtle-shell',
    catalyst: 'Turtle Shell',
    shotName: 'Slow Shot',
    shotPower: '65',
    burstName: 'Slow Burst',
    burstPower: '160',
    cannonName: 'Slow Cannon',
    cannonPower: '200',
    effect: 'All-enemy damage plus Slow at 75% base chance — a reliable opener on bosses vulnerable to Slow.',
  },
  {
    id: 'combine-iron-draft',
    catalyst: 'Iron Draft',
    shotName: 'Vulner Shot',
    shotPower: '65',
    burstName: 'Vulner Burst',
    burstPower: '160',
    cannonName: 'Vulner Cannon',
    cannonPower: '200',
    effect: 'All-enemy damage plus halves enemy Defense and Magic Defense (rounded down) at 75% base chance.',
  },
  {
    id: 'combine-dark-matter',
    catalyst: 'Dark Matter',
    shotName: 'Chaos Shot',
    shotPower: '70 (Confuse)',
    burstName: 'Chaos Burst',
    burstPower: '145 (Poison)',
    cannonName: 'Chaos Cannon',
    cannonPower: '185 (Instant Death)',
    effect: 'Tier-dependent status at 75% base chance: Confuse (Shot), Poison (Burst), or Instant Death (Cannon — great for clearing Cloister packs!).',
  },
];

export const CONDEMN_SPELLS: readonly CondemnSpellEntry[] = [
  { name: 'Rejuvenation', mirrorSpell: 'Cura', effect: 'Delayed single-target HP heal.' },
  { name: 'Recuperation', mirrorSpell: 'Esuna', effect: 'Delayed single-target status cure.' },
  { name: 'Brimstone', mirrorSpell: 'Fira', effect: 'Delayed single-target Fire damage.' },
  { name: 'Black Frost', mirrorSpell: 'Blizzara', effect: 'Delayed single-target Ice damage.' },
  { name: 'Judgement', mirrorSpell: 'Thundara', effect: 'Delayed single-target Lightning damage.' },
  { name: 'Salientia', mirrorSpell: 'Toad', effect: 'Delayed Toad infliction (fails on Heavy enemies).' },
  { name: 'Doom', mirrorSpell: 'Death', effect: 'Delayed Instant Death (fails on Heavy enemies).' },
  { name: 'Still Wing', mirrorSpell: 'Stop', effect: 'Delayed Stop infliction (fails on Heavy enemies).' },
];

export const PREDICT_MP_DIGIT_TABLE: readonly PredictMpDigitEntry[] = [
  {
    digit: 0,
    spell: 'Cleansing',
    power: '250',
    target: 'All Enemies',
    safe: true,
    effect: 'Non-elemental nuke hitting all enemies only — completely safe for your party!',
  },
  {
    digit: 1,
    spell: 'Deluge',
    power: '180',
    target: 'Everyone (Party + Enemies)',
    safe: false,
    effect: 'Water damage plus Toad to every unit on the field.',
  },
  {
    digit: 2,
    spell: 'Eruption',
    power: '165',
    target: 'Everyone (Party + Enemies)',
    safe: false,
    effect: 'Fire damage plus Sap to every unit on the field.',
  },
  {
    digit: 3,
    spell: 'Starfall',
    power: '190',
    target: 'Everyone (Party + Enemies)',
    safe: false,
    effect: 'Non-elemental damage plus Instant Death (sometimes strikes twice) to everyone.',
  },
  {
    digit: 4,
    spell: 'Rockslide',
    power: '160',
    target: 'Everyone (Party + Enemies)',
    safe: false,
    effect: 'Earth damage (sometimes strikes twice) to every unit on the field.',
  },
  {
    digit: 5,
    spell: 'Divine Judgment',
    power: '220 dmg / 240 heal',
    target: 'Enemies (Damage) & Party (Heal)',
    safe: true,
    effect: 'Holy damage (with occasional MP drain) to enemies while healing your party!',
  },
  {
    digit: 6,
    spell: 'Healing Wind',
    power: '155',
    target: 'Party Only',
    safe: false,
    effect: 'Heals party HP and wipes statuses — caution: also strips helpful buffs like Protect, Shell, and Haste!',
  },
  {
    digit: 7,
    spell: 'Blessing',
    power: '210',
    target: 'Party Only',
    safe: true,
    effect: 'Strong party-wide HP heal without removing your buffs.',
  },
  {
    digit: 8,
    spell: 'Hurricane',
    power: '200',
    target: 'Everyone (Party + Enemies)',
    safe: false,
    effect: 'Wind damage plus Silence to every unit on the field.',
  },
  {
    digit: 9,
    spell: 'Pestilence',
    power: '180',
    target: 'Party Only',
    safe: false,
    effect: 'Poison damage plus Poison status to your own party — pure self-harm, avoid digit 9!',
  },
];

export const PREDICT_SAFE_LOOP_TIP =
  'Safe 0 -> 7 -> 0 Loop: Start with current MP ending in 0. Cast Rank 2 (-3 MP) to trigger Cleansing (all enemies) and land on digit 7, then cast Rank 3 (-7 MP) to trigger Blessing (party heal) and land right back on digit 0! Fun secret: casting !Predict while Zombified displays "Do you think I’m pretty?" with no effect.';

export const DARK_ARTS_SPELLS: readonly DarkArtSpell[] = [
  {
    id: 'dark-art-drain-touch',
    tier: 1,
    name: 'Drain Touch',
    mp: 15,
    power: '80',
    target: 'Single Enemy',
    element: 'Non-elemental',
    effect: 'Unblockable HP drain that still heals Undead casters — Necromancer’s best in-battle self-heal.',
    learnFrom: 'Mindflayer (Final Void Realm / Cloister of the Dead), The Damned (Pyramid of Moore / Island Shrine)',
    spoilerLearnFrom: 'Mindflayer (Interdimensional Rift Final Floor / Cloister of the Dead), The Damned (Pyramid of Moore / Island Shrine)',
    note: 'Some players receive Drain Touch automatically during the post-boss cavern event; Mindflayer or The Damned teaches it if missing.',
  },
  {
    id: 'dark-art-dark-haze',
    tier: 1,
    name: 'Dark Haze',
    mp: 18,
    power: '—',
    target: 'All Enemies',
    element: 'Status Only',
    effect: 'Inflicts Old and Confuse (75% base accuracy; deals no direct HP damage).',
    learnFrom: 'Lemure (Phoenix Tower), Exoray (Sealed Temple)',
  },
  {
    id: 'dark-art-deep-freeze',
    tier: 2,
    name: 'Deep Freeze',
    mp: 38,
    power: '190',
    target: 'Single or All Enemies',
    element: 'Ice',
    effect: 'Heavy Ice damage plus Stop (boostable with Chaos Orb or Frost Rod).',
    learnFrom: 'Assassin (Sealed Temple), Dark Elemental (Sealed Temple — Arena or random)',
  },
  {
    id: 'dark-art-evil-mist',
    tier: 2,
    name: 'Evil Mist',
    mp: 38,
    power: '190',
    target: 'All Enemies',
    element: 'Poison',
    effect: 'Heavy Poison damage plus Poison status to all enemies.',
    learnFrom: 'Zombie Dragon (Drakenvale), Unknown (Green Slime / Heart-type in Great Sea Trench)',
  },
  {
    id: 'dark-art-meltdown',
    tier: 3,
    name: 'Meltdown',
    mp: 38,
    power: '190',
    target: 'Single or All Enemies',
    element: 'Fire',
    effect: 'Heavy Fire damage plus Sap / HP Leak (boostable with Chaos Orb or Flame Rod).',
    learnFrom: 'Liquid Flame (Phoenix Tower staircase / Cloister of the Dead), Claret Dragon (Sealed Temple — Lethe Court)',
  },
  {
    id: 'dark-art-hellwind',
    tier: 3,
    name: 'Hellwind',
    mp: 38,
    power: '190',
    target: 'All Enemies',
    element: 'Wind',
    effect: 'Heavy Wind damage plus Petrify (boostable with Air Knife or Magus Rod!).',
    learnFrom: "Objet d'Art (Castle of Bal B2 / Pyramid of Moore), Stingray (World 3 Sea / River of Souls B3)",
  },
  {
    id: 'dark-art-chaos-drive',
    tier: 4,
    name: 'Chaos Drive',
    mp: 38,
    power: '190',
    target: 'All Enemies',
    element: 'Lightning',
    effect: 'Heavy Lightning damage plus Paralyze (boostable with Chaos Orb or Thunder Rod).',
    learnFrom: 'Mini Satana (Sealed Temple — Entrance & Dungeon)',
  },
  {
    id: 'dark-art-curse',
    tier: 4,
    name: 'Curse',
    mp: 42,
    power: '—',
    target: 'Single or All Enemies',
    element: 'Status Only',
    effect: 'Inflicts a random status from 10: Toad, Mini, Poison, Darkness, Old, Sleep, Confuse, Berserk, Silence, or Sap.',
    learnFrom: 'Ironclad (Sealed Temple — Heart of Ronka / Lethe Court)',
  },
  {
    id: 'dark-art-dark-flare',
    tier: 5,
    name: 'Dark Flare',
    mp: 52,
    power: '200',
    target: 'All Enemies',
    element: 'Non-elemental',
    effect: 'Magic-Defense-piercing group nuke — cuts straight through high-M.DEF bosses.',
    learnFrom: 'Tonberry (Istory Falls), Void Castle Specter (Sealed Temple / Kuza Castle)',
    spoilerLearnFrom: "Tonberry (Istory Falls), Exdeath's Soul (Sealed Temple / Kuza Castle)",
  },
  {
    id: 'dark-art-doomsday',
    tier: 5,
    name: 'Doomsday',
    mp: 66,
    power: '254',
    target: 'All Enemies',
    element: 'Non-elemental',
    effect: 'Strongest Dark Art nuke (unlike Dark Flare, it does not pierce Magic Defense).',
    learnFrom: 'Hades (Sealed Temple — Lethe Court)',
  },
];

export const GBA_BONUS_JOB_GUIDES: readonly GbaBonusJobGuide[] = [
  {
    id: 'job-gladiator',
    name: 'Gladiator',
    totalAbp: 700,
    unlockSummary:
      'World 3 — unseal all 12 Legendary Weapons in Kuza Castle, dive into the bubbling southern sea trench southwest of Phantom Village, and pick up the 3 shards inside the entrance cavern.',
    statMods: 'STR +26 (50 — ties Monk!), AGI +14 (38 — ties Ninja!), STA +3 (27 — low HP), MAG -14 (10)',
    defaultCommand: '!Finisher',
    innateAndInheritance:
      'No innate passives. Mastering Gladiator transfers only its STR/AGI/STA stat bonuses to Freelancer and Mime — Long Reach does NOT auto-inherit.',
    equipment:
      'Knives, Swords, Knight Swords, Spears, Axes (not Hammers), Bows; Shields, Heavy & Light Helms, Heavy & Light Armor, Armlets.',
    levels: [
      {
        level: 1,
        ability: 'Lure',
        kind: 'Support',
        abp: 30,
        cumulativeAbp: 30,
        effect: 'Sharply increases random encounter rate for faster grinding.',
      },
      {
        level: 2,
        ability: '!Finisher',
        kind: 'Command',
        abp: 70,
        cumulativeAbp: 100,
        effect:
          'Single-target gamble scaling with Gladiator Job Level: Miss, Weapon Critical, or a 9,999-damage Elemental Strike matching the hero’s Crystal element (still obeys enemy elemental resists/absorbs).',
      },
      {
        level: 3,
        ability: 'Long Reach',
        kind: 'Support',
        abp: 150,
        cumulativeAbp: 250,
        effect: 'Deals full physical weapon damage from the Back Row with any weapon.',
      },
      {
        level: 4,
        ability: '!Bladeblitz',
        kind: 'Command',
        abp: 450,
        cumulativeAbp: 700,
        effect:
          'Hits all enemies for exact 75% (3/4) of your !Attack multiplier. Respects evasion and row, skips random weapon spell procs, spends MP per target on MP-crit weapons, and cannot be used with Harps, Wonder Wand, or Blood Sword.',
      },
    ],
    bestCombos: [
      'Pair Gladiator with !Jump and Longinus or Dragon Lance to out-damage Dragoon from the Back Row.',
      'Equip !Aim with Fairy’s Bow to out-damage Ranger while taking half physical damage in the Back Row.',
      'Combine !Spellblade (Break) + !Bladeblitz for instant group petrification, and wear Aegis Shield to patch low HP and Magic Defense.',
    ],
    specialNote:
      'Crystal elements for !Finisher: Bartz = Wind, Lenna = Water, Faris = Fire, 4th Hero = Earth. (One older guide misprints !Bladeblitz as 400 ABP; verified cost is 450 ABP for 700 total.)',
    spoilerSpecialNote:
      'Crystal elements for !Finisher: Bartz = Wind, Lenna = Water, Faris = Fire, Krile = Earth. (One older guide misprints !Bladeblitz as 400 ABP; verified cost is 450 ABP for 700 total.)',
  },
  {
    id: 'job-cannoneer',
    name: 'Cannoneer',
    totalAbp: 500,
    unlockSummary:
      'World 3 — unseal all 12 Legendary Weapons in Kuza Castle, dive into the bubbling southern sea trench southwest of Phantom Village, and pick up the 3 shards inside the entrance cavern.',
    statMods: 'STR +9 (33), AGI +6 (30), STA +6 (30), MAG +4 (28)',
    statConflictNote:
      'Guide conflict: one major reference lists STR +9, AGI +6, STA +6, MAG +4 (all four stats above Freelancer), while another lists STR +5, AGI +5, STA -10, MAG -5.',
    defaultCommand: '!Open Fire',
    innateAndInheritance:
      'No innate passives. Mastering Cannoneer transfers only stat bonuses — EXP Up does NOT auto-inherit and must be equipped.',
    equipment:
      'Knives, Swords (including Ultima Weapon); Shields, Combat & Magic Hats, Light Armor (Vishnu Vest, Mirage Vest, Bone Mail), Robes (Robe of Lords), Armlets, Accessories.',
    levels: [
      {
        level: 1,
        ability: '!Open Fire',
        kind: 'Command',
        abp: 50,
        cumulativeAbp: 50,
        effect:
          'Unblockable, row-ignoring, non-elemental single-target cannon shot scaling on Level only: Black Shot ~40.6% (104/256, Darkness), Purple Shot ~24.2% (62/256, Poison), Red Shot ~23.4% (60/256, Confuse — bypasses Confuse immunity!), or X Shot ~11.7% (30/256, Instant Death — works even on Undead!).',
      },
      {
        level: 2,
        ability: 'EXP Up',
        kind: 'Support',
        abp: 150,
        cumulativeAbp: 200,
        effect: 'Boosts post-battle EXP earned by +50% (1.5x) for the wearer.',
      },
      {
        level: 3,
        ability: '!Combine',
        kind: 'Command',
        abp: 300,
        cumulativeAbp: 500,
        effect:
          'Fuses Buckshot, Blastshot, or Blitzshot with 16 catalysts (48 recipes total) into unblockable, Defense-ignoring, Level-scaling all-enemy blasts with 75% base status accuracy. Mimicking !Combine uses 0 items!',
      },
    ],
    bestCombos: [
      'Chain !Combine into !Mime to unleash free zero-ammo Blitzshot salvos every turn.',
      'Use Needle Cannon (Blitzshot + Gold Needle) for guaranteed 3,000 fixed damage through extreme Defense.',
      'Open boss fights with Slow Cannon (Turtle Shell) or Vulner Cannon (Iron Draft) to cripple Speed or halve Defense and Magic Defense.',
    ],
    specialNote:
      'Buy Buckshot, Blastshot, and Blitzshot from the traveling ammo merchant at Crescent, Karnak, and Castle of Bal after watching his cavern scene.',
  },
  {
    id: 'job-oracle',
    name: 'Oracle',
    totalAbp: 520,
    unlockSummary:
      'World 3 — unseal all 12 Legendary Weapons in Kuza Castle, dive into the bubbling southern sea trench southwest of Phantom Village, and pick up the 3 shards inside the entrance cavern.',
    statMods: 'STR -9 (15), AGI -1 (23), STA -4 (20), MAG +36 (60 — highest Magic in Advance!)',
    defaultCommand: '!Condemn',
    innateAndInheritance:
      'No innate passives. Mastering Oracle raises Freelancer and Mime Magic to 60 (+36 bonus, passing Summoner’s 57!). ABP Up and Read Ahead do NOT auto-inherit and must be equipped.',
    equipment: 'Staves only (no Rods or Bells); Magic Hats, Robes, Armlets, Accessories.',
    levels: [
      {
        level: 1,
        ability: '!Condemn',
        kind: 'Command',
        abp: 20,
        cumulativeAbp: 20,
        effect:
          '0-MP single-target spell on a countdown timer (shorter at higher Oracle Job Level, minimum 10; ignores Silence, Toad, and Reflect; fails on Heavy targets; 8 possible spells).',
      },
      {
        level: 2,
        ability: '!Predict',
        kind: 'Command',
        abp: 50,
        cumulativeAbp: 70,
        effect:
          'Pick Rank 1 (1 MP, 5-unit delay), Rank 2 (3 MP, 4-unit delay), or Rank 3 (7 MP, 3-unit delay). The spell depends on the last digit of your current MP before spending, and strength scales on each target’s last HP digit (0 lowest to 9 highest).',
      },
      {
        level: 3,
        ability: 'ABP Up',
        kind: 'Support',
        abp: 150,
        cumulativeAbp: 220,
        effect: 'Increases post-battle Ability Points (ABP) earned by +50% (1.5x) for the wearer.',
      },
      {
        level: 4,
        ability: 'Read Ahead',
        kind: 'Support',
        abp: 300,
        cumulativeAbp: 520,
        effect: 'Sharply reduces random encounter rate — a lifesaver during the 5:00 Softener Sprint.',
      },
    ],
    bestCombos: [
      'Master Oracle on every caster to push Freelancer and Mime to 60 Magic for stronger Dualcast Meteor, Flare, Holy, and Bahamut.',
      'Equip Read Ahead + Thief’s Sprint during the 5:00-minute Softener Sprint to reach the Arena with minutes to spare.',
      'Use the 0 -> 7 -> 0 Predict loop (Rank 2 Cleansing -> Rank 3 Blessing) for safe group nukes and free heals.',
    ],
    specialNote:
      'True mastery total is 520 ABP (20 + 50 + 150 + 300) — a few older lists misprint !Condemn as 25 ABP / 525 total.',
  },
  {
    id: 'job-necromancer',
    name: 'Necromancer',
    totalAbp: 750,
    unlockSummary:
      'Postgame — clear the Sealed Temple and defeat the Ancient Void Sovereign in Lethe Court.',
    spoilerUnlockSummary:
      'Postgame — clear the Sealed Temple and defeat Enuo in Lethe Court.',
    statMods: 'STR +4 (28), AGI +1 (25), STA +21 (45 — Knight-tier HP!), MAG +29 (53 — Black Mage-tier Magic!)',
    defaultCommand: '!Dark Arts (all learned tiers innate while Necromancer)',
    innateAndInheritance:
      'Innate Undead while in the Necromancer job: healed by Death and Drain, immune to standard instant Death, and Chaos Orb’s Sap becomes permanent Regen! Caution: Cure spells and healing potions damage Undead allies in battle (use Drain Touch or White Wind instead; out-of-battle healing and Raise/Arise/Phoenix Down work normally). Undead NEVER auto-inherits to Freelancer or Mime.',
    equipment: 'Knives, Rods; Magic Hats, Robes, Armlets, Accessories (top match for Chaos Orb).',
    levels: [
      {
        level: 1,
        ability: '!Oath',
        kind: 'Command',
        abp: 15,
        cumulativeAbp: 15,
        effect:
          'Randomly summons 1 of 4 undead monsters: Skeleton 37.5% (3/8, Thundara), Rajiformes 25% (2/8, Aqua Breath), Flaremancer 25% (2/8, Flare), or Zombie Dragon 12.5% (1/8, Zombie Breath).',
      },
      {
        level: 2,
        ability: '!Dark Arts Lv. 1',
        kind: 'Command',
        abp: 30,
        cumulativeAbp: 45,
        effect: 'Unlocks Drain Touch and Dark Haze on other jobs.',
      },
      {
        level: 3,
        ability: '!Dark Arts Lv. 2',
        kind: 'Command',
        abp: 45,
        cumulativeAbp: 90,
        effect: 'Unlocks Deep Freeze and Evil Mist on other jobs.',
      },
      {
        level: 4,
        ability: '!Dark Arts Lv. 3',
        kind: 'Command',
        abp: 60,
        cumulativeAbp: 150,
        effect: 'Unlocks Meltdown and Hellwind on other jobs.',
      },
      {
        level: 5,
        ability: '!Dark Arts Lv. 4',
        kind: 'Command',
        abp: 100,
        cumulativeAbp: 250,
        effect: 'Unlocks Chaos Drive and Curse on other jobs.',
      },
      {
        level: 6,
        ability: '!Dark Arts Lv. 5',
        kind: 'Command',
        abp: 200,
        cumulativeAbp: 450,
        effect: 'Unlocks Dark Flare and Doomsday on other jobs.',
      },
      {
        level: 7,
        ability: 'Undead',
        kind: 'Support',
        abp: 300,
        cumulativeAbp: 750,
        effect: 'Grants Undead traits (Death immunity/heal, Chaos Orb Regen) to another job.',
      },
    ],
    bestCombos: [
      'Equip Chaos Orb on Necromancer to boost Deep Freeze, Meltdown, and Chaos Drive while turning Sap into permanent Regen.',
      'Pair Necromancer with !Blue (White Wind heals Undead safely!) or !Time (Quick -> double Dark Flare).',
      'To learn a Dark Art, a character currently in the Necromancer job must land the killing blow; once learned, it is shared party-wide. Dark Arts cannot be reflected, cannot be Dualcast, and are blocked by Silence.',
    ],
    specialNote:
      'True mastery total is 750 ABP (15 + 30 + 45 + 60 + 100 + 200 + 300) — one popular chart mis-adds 250 + 200 as 350 and prints 650 by mistake.',
  },
];

export const CLOISTER_OVERVIEW: CloisterOverview = {
  unlockCondition:
    'Defeat the Ancient Void Sovereign at the end of Lethe Court in the Sealed Temple.',
  spoilerUnlockCondition:
    'Defeat Enuo at the end of Lethe Court in the Sealed Temple.',
  entrance:
    'Middle sealed door inside the underwater entrance cavern (???) south/southwest of Phantom Village.',
  structure: '6 Waves × 5 consecutive boss battles = 30 fights total',
  rules: [
    'Within each 5-boss wave, battles run back-to-back with no menu access, no healing, and no job or gear swaps between fights.',
    'Between waves, you enter a break room where you can heal, change jobs and equipment, and decide whether to push on or exit.',
    'Exiting early resets your run back to Wave 1 on your next visit.',
    'Cloister bosses have no steals, no item drops, and no separate Bestiary slots — however, defeating them logs their original main-game Bestiary entry, letting you recover missed bosses!',
    'You can replay the Cloister as many times as you like.',
  ],
  notIncludedNote:
    'Gilgamesh, the Final Void Avatar, Machine Superboss, Dragon Superboss, Grand Aevis, and Guardian do not appear in the Cloister.',
  spoilerNotIncludedNote:
    'Gilgamesh, Neo Exdeath, Omega, Shinryu, Grand Aevis, and Guardian do not appear in the Cloister.',
  rewardName: 'Medal of Smiting',
  rewardDescription:
    'Speak to the entrance cavern NPC after clearing Wave 6 to receive this trophy key item ("Smiter of Evil"). It has no combat effect (it also unlocked an achievement in the discontinued 2013/2015 ports).',
};

export const CLOISTER_WAVES: readonly CloisterWave[] = [
  {
    wave: 1,
    title: 'Wave 1 — Early Bosses & Gil Turtle',
    prepTip: 'Bring Float (or Mighty Guard), Dispel, and Blizzaga Spellblade for Gil Turtle at the end of the wave.',
    bosses: [
      {
        order: 1,
        name: 'Wing Raptor',
        hp: '12,000',
        tactics: 'Same folded-wing counter; !Rapid Fire ignores Defense and wipes it fast.',
      },
      {
        order: 2,
        name: 'Garula',
        hp: '10,000',
        tactics: 'Still vulnerable to Toad and most status ailments; bursts down quickly.',
      },
      {
        order: 3,
        name: 'Siren',
        hp: '14,000',
        tactics: 'Upgraded to Curaga and Thundaga; keeps the same living/undead form swap (Fire hurts undead form).',
      },
      {
        order: 4,
        name: 'Magissa & Forza',
        hp: '13,000 / 16,000',
        tactics: 'Forza starts on the field right away, and Magissa opens with a unique group Regen.',
      },
      {
        order: 5,
        name: 'Gil Turtle',
        hp: '40,000',
        tactics: 'Keep Float up for its death Earthquake! Dispel Protect/Shell, then hit with Blizzaga Spellblade + !Rapid Fire.',
      },
    ],
  },
  {
    wave: 2,
    title: 'Wave 2 — Multi-Target & No-Magic Tests',
    prepTip: 'Bring Level 5 Death, Odin (or Chaos Cannon), and strong physical attackers for Minotaur’s no-magic rule.',
    bosses: [
      {
        order: 6,
        name: 'Liquid Flame',
        hp: '13,000',
        tactics: 'Not Heavy — Blizzaga Spellblade knocks it out in a single strike.',
      },
      {
        order: 7,
        name: 'Soul Cannon & 2x Launcher',
        hp: '30,000 / 12,000 each',
        tactics: 'Both Launchers are Level 50 (Level 5 Death wipes both at once); Soul Cannon is weak to Lightning.',
      },
      {
        order: 8,
        name: '6x Purobolos',
        hp: '6,000 each',
        tactics: 'Revive each other with Arise and counter Summons with Curaga; Odin Zantetsuken or group !Combine clears all six together.',
      },
      {
        order: 9,
        name: 'Minotaur',
        hp: '24,000',
        tactics: 'Magic is locked out here; still lacks enough MP to cast Holy on death, so physical attacks win cleanly.',
      },
      {
        order: 10,
        name: 'Triton, Nereid & Phobos',
        hp: '18,000 (shared)',
        tactics: 'Revive each other if defeated separately — Odin Zantetsuken or Chaos Cannon wipes all three in one move.',
      },
    ],
  },
  {
    wave: 3,
    title: 'Wave 3 — Archeodemon Wall',
    prepTip: 'Hardest wave in the Cloister! Bring Quick + Dualcast Meteor (or Bahamut) specifically for Archeodemon (#14), plus Needle Cannon / Firaga.',
    bosses: [
      {
        order: 11,
        name: 'Byblos',
        hp: '12,000',
        tactics: 'Not Heavy and weak to Fire — Firaga Spellblade one-shots it.',
      },
      {
        order: 12,
        name: 'Tyrannosaur',
        hp: '22,000',
        tactics: 'Not Heavy and weak to Fire — Firaga Spellblade or Phoenix Down destroys it.',
      },
      {
        order: 13,
        name: 'Dragon Pod & Dragon Flowers',
        hp: '20,000–22,000 / 3,000 each',
        tactics: 'Pod is still weak to Instant Death (Death Potion); Needle Cannon (3,000 fixed damage) sweeps all Flowers at once.',
        note: 'Minor guide conflict: sources report 20,000 vs. 22,000 HP for the Pod and 4 vs. 5 Flowers.',
      },
      {
        order: 14,
        name: 'Archeodemon',
        hp: '50,000',
        tactics: 'Hardest fight in the Cloister! Identical to the Dungeon fight: absorbs all 8 elements and heals to full via self-Death if hit by physicals. Spam Quick + Dualcast Meteor or Bahamut.',
      },
      {
        order: 15,
        name: 'Apanda',
        hp: '35,000',
        tactics: 'Weak to Fire; summoning Ifrit makes it cower in fear.',
      },
    ],
  },
  {
    wave: 4,
    title: 'Wave 4 — High-Defense & Super-Charge Bosses',
    prepTip: 'Pack Needle Cannon or !Rapid Fire for Jackanapes, plus Odin / Death Potion / Banish for Twintania’s Giga Flare charge.',
    bosses: [
      {
        order: 16,
        name: 'Manticore',
        hp: '13,000',
        tactics: 'Not Heavy — vulnerable to Instant Death or any quick burst.',
      },
      {
        order: 17,
        name: 'Adamantoise',
        hp: '18,000',
        tactics: 'Opens with Protect and Shell; Dispel then Blizzaga Spellblade one-shots it.',
      },
      {
        order: 18,
        name: 'Jackanapes',
        hp: '6,000',
        tactics: 'Extreme Defense/Magic Defense and absorbs all elements — use !Rapid Fire or 2x Needle Cannon.',
      },
      {
        order: 19,
        name: 'Calofisteri',
        hp: '24,000',
        tactics: 'Low offensive threat; Silence or non-reflectable attacks finish her fast.',
      },
      {
        order: 20,
        name: 'Twintania',
        hp: '55,000',
        tactics: 'Wait until it charges Giga Flare, then one-shot it with Odin, Death Potion, or Banish.',
      },
    ],
  },
  {
    wave: 5,
    title: 'Wave 5 — Gimmick & Counter Gauntlet',
    prepTip: 'Bring Spellblade (Silence, Sleep, Flare), Blue Magic (Aqua Breath), and Carbuncle / Mighty Guard.',
    bosses: [
      {
        order: 21,
        name: 'Omniscient',
        hp: '23,000',
        tactics: 'Counters physicals with Return! Lock it down with Silence Spellblade + !Rapid Fire, or hit it with Wind magic (Aeroga / Syldra).',
      },
      {
        order: 22,
        name: 'Wendigo',
        hp: '30,000',
        tactics: 'Four-body shell game where decoys counter with Frost; use targeted Flare Spellblade or group magic while wearing Ice Shields.',
      },
      {
        order: 23,
        name: 'Sandworm',
        hp: '18,000',
        tactics: 'Weak to Aqua Breath (skips hole Gravity counters, though its upgraded HP takes more than one cast).',
      },
      {
        order: 24,
        name: 'Atomos',
        hp: '25,000',
        tactics: 'Still weak to Sleep — Sleep Spellblade + !Rapid Fire ends the fight safely.',
      },
      {
        order: 25,
        name: 'Void Castle Sorceress',
        spoilerName: 'Halicarnassus',
        hp: '44,444',
        tactics: 'Counters !Summon heavily; set Carbuncle or Mighty Guard and finish with Flare Spellblade + !Rapid Fire.',
      },
    ],
  },
  {
    wave: 6,
    title: 'Wave 6 — Grand Finale',
    prepTip: 'Bring Odin / Chaos Cannon / Death Potion (for #26 and #30’s Barriers), Float + Carbuncle (for #28), and Spellblade (Firaga, Bio, Flare).',
    bosses: [
      {
        order: 26,
        name: '4x Crystal (The Sealed)',
        hp: '15,000 each',
        tactics: 'Not Heavy — a single Odin Zantetsuken, Banish, Death Potion, or Chaos Cannon clears all four at once.',
      },
      {
        order: 27,
        name: 'Melusine',
        hp: '24,000',
        tactics: 'Starts weak to Fire; turn-1 Firaga Spellblade + !Rapid Fire wins before she shifts barriers.',
      },
      {
        order: 28,
        name: 'Catastrophe',
        hp: '33,333',
        tactics: 'Keep Float + Carbuncle up so 100 Gs and 50 Gs bounce harmlessly off Reflect.',
      },
      {
        order: 29,
        name: 'Azulmagia',
        hp: '40,000',
        tactics: 'Weak to Poison; Bio Spellblade + !Rapid Fire drops it in a single flurry.',
      },
      {
        order: 30,
        name: 'Void Barrier Fiend & 4x Barrier',
        spoilerName: 'Necrophobe & 4x Barrier',
        hp: '55,055 / 12,000 each',
        tactics: 'Final Cloister boss! Clear all four Reflect-shielded Barriers with Chaos Cannon, Death Potion, Catoblepas, Bahamut, or Zeninage. Wait 1 turn after Flash, then finish the main body with elemental Spellblade + !Rapid Fire (no Gilgamesh rescue occurs here).',
      },
    ],
  },
];
