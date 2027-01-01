import type { SearchDocument } from '../types/guide';
import { ACHIEVEMENTS, EDITION_DELTAS } from '../data/achievementsAndEditions';
import { BESTIARY_SPOILER_NAMES, BESTIARY_SUMMARY_ROWS } from '../data/bestiaryMeta';
import { GBA_BONUS_SEARCH_SUMMARIES } from '../data/gbaBonusMeta';
import {
  CHEST_LOCATIONS,
  CHICKEN_VS_BRAVE,
  PIANOS,
  SEALED_WEAPONS,
  TABLETS_GUIDE,
} from '../data/chestsAndCollectibles';
import {
  DANCER_DANCES,
  GAIA_TERRAINS,
  GBA_BONUS_JOBS,
  JOB_CLASSES,
  MIX_RECIPES,
  RANGER_ANIMALS,
  SPELLBLADE_NOTES,
  TOTAL_MASTER_ABP,
} from '../data/jobsAndAbilities';
import { MAGIC_SPELLS, TOWN_SHOPS } from '../data/magicAndShops';
import { WALKTHROUGH_STEPS } from '../data/walkthrough';

/**
 * Cold-Load-Safe Global Search Index covering ALL 9 SearchDocument['kind'] types:
 *   walkthrough | bestiary | item | spell | shop | chest | job | ability | achievement
 *
 * Imports ONLY lightweight `bestiaryMeta.ts` — NEVER statically imports `bestiary.ts`
 * or `itemsEncyclopedia.ts` (0 B encyclopedia preload on cold load).
 *
 * Strictly enforces ZERO spoiler leaks when `spoilerSafe === true`:
 *   Neo Exdeath, Exdeath, Krile, Galuf's sacrifice, Interdimensional Rift,
 *   Omega, Shinryu, Merged World, Famed Mimic Gogo / Gogo, Enuo.
 */

const PROTECTED_SPOILER_PATTERNS: readonly [RegExp, string][] = [
  [/\bNeo Exdeath\b/gi, 'Final Void Avatar'],
  [/\bCastle Exdeath\b/gi, 'World 2 Dark Castle'],
  [/\bExdeath(?:['’]s)?\b/gi, 'Dark Sovereign'],
  [/\bKrile\b/gi, 'Successor Warrior'],
  [/\bGaluf['’]?s?\s+sacrifice\b/gi, 'Veteran Hero Climax'],
  [/\bGaluf\s+dies\b/gi, 'Veteran Hero Climax'],
  [/\bGaluf['’]?s?\s+World\b/gi, 'World 2'],
  [/\bInterdimensional Rift\b/gi, 'Final Dimensional Void'],
  [/\bRift\b/gi, 'Void'],
  [/\bHalicarnassus\b/gi, 'Void Castle Throne Boss'],
  [/\bNecrophobe\b/gi, 'Final Floor Guardian'],
  [/\bOmega Mk\.?\s*II\b/gi, 'Bonus Machine Superboss'],
  [/\bOmega Badge\b/gi, 'Superboss Machine Badge'],
  [/\bOmega\b/gi, 'Dimensional Machine Superboss'],
  [/\bNeo Shinryu\b/gi, 'Bonus Dragon Superboss'],
  [/\bShinryu\b/gi, 'Dimensional Dragon Superboss'],
  [/\bMerged World\b/gi, 'World 3'],
  [/\bFamed Mimic Gogo\b/gi, 'Sunken Tower Mimic'],
  [/\bGogo\b/gi, 'Sunken Tower Mimic'],
  [/\bEnuo\b/gi, 'Sealed Temple Final Boss'],
];

function sanitizeSafeText(text: string): string {
  let out = text;
  for (const [pattern, replacement] of PROTECTED_SPOILER_PATTERNS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

interface IconicItemSummary {
  id: string;
  name: string;
  spoilerName?: string;
  subtitle: string;
  keywords: string;
  spoilerKeywords?: string;
  badge: string;
}

const ICONIC_ITEM_SUMMARIES: readonly IconicItemSummary[] = [
  // 4 Genji Steals
  { id: 'item-acc-genji-gloves', name: 'Genji Gloves', subtitle: "GENJI STEAL #1 · DEF 12 · Steal from Gilgamesh (#262) on Xezat's Fleet (World 2)", keywords: 'genji gloves steal gilgamesh xezat fleet missable 262 accessory', badge: 'Genji #1' },
  { id: 'item-arm-genji-helm', name: 'Genji Helm', subtitle: 'GENJI STEAL #2 · DEF 15 · Steal from Transformed Gilgamesh (#272) on 11F (open Empty Chest!)', keywords: 'genji helm steal gilgamesh 11f empty chest transformed missable 272 helm', spoilerKeywords: 'Castle Exdeath', badge: 'Genji #2' },
  { id: 'item-arm-genji-shield', name: 'Genji Shield', subtitle: 'GENJI STEAL #3 · DEF 9 · EVA 50% · Turn-1 Steal from Solo Gilgamesh (#295) Final Floor Area 1', keywords: 'genji shield steal gilgamesh final floor turn 1 missable 295', spoilerKeywords: 'Interdimensional Rift', badge: 'Genji #3' },
  { id: 'item-arm-genji-armor', name: 'Genji Armor', subtitle: 'GENJI STEAL #4 · DEF 22 · Steal from Gilgamesh (#298) during Final Floor Area 4 Guardian (<10,000 HP!)', keywords: 'genji armor steal gilgamesh final floor area 4 guardian 10000 hp self-destruct missable 298', spoilerKeywords: 'Interdimensional Rift Necrophobe', badge: 'Genji #4' },

  // Iconic Weapons & Battle-Usable Rods
  { id: 'item-wep-chicken-knife', name: 'Chicken Knife', subtitle: 'Knife · Max 127 ATK (254 escapes) · AGI +5 · STR+AGI multiplier · Moore World 3 Right Chest', keywords: 'weapon knife chicken knife brave blade moore rapid fire flee bypass best physical', badge: 'Ultimate' },
  { id: 'item-wep-brave-blade', name: 'Brave Blade', subtitle: 'Knight Sword · Base 150 ATK · STR +5 · Regains ATK via wins in Pixel Remaster · Moore Left Chest', keywords: 'weapon sword brave blade chicken knife moore patch v1.0.7 recover wins', badge: 'Ultimate' },
  { id: 'item-wep-ragnarok', name: 'Ragnarok', subtitle: 'Knight Sword · ATK 140 · Final Floor Area 3 Chest (guarded by Superboss #300)', keywords: 'weapon sword ragnarok final floor chest 215', spoilerKeywords: 'Shinryu Interdimensional Rift Neo Exdeath', badge: 'Weapon' },
  { id: 'item-wep-dragon-lance', name: 'Dragon Lance', subtitle: 'Spear · ATK 119 · Dragon Slayer (2x Jump) · Rare Steal: Crystal Dragon #222 / Jura Aevis #291', keywords: 'weapon spear dragon lance crystal dragon jura aevis jump', spoilerKeywords: 'Shinryu Neo Exdeath', badge: 'Weapon' },
  { id: 'item-wep-twin-lance', name: 'Twin Lance', subtitle: 'Spear · ATK 61 · Strikes TWICE per attack · Thief / Ninja / Mime / Freelancer', keywords: 'weapon spear twin lance double hit phantom village hidden shop king behemoth', badge: 'Weapon' },
  { id: 'item-wep-thief-knife', name: 'Thief Knife', subtitle: 'Knife · ATK 66 · 50% Mug proc on Attack · Phantom Village Pub rear barrel', keywords: 'weapon knife thief knife mug steal phantom village mirage barrel', badge: 'Weapon' },
  { id: 'item-wep-wonder-wand', name: 'Wonder Wand', subtitle: 'Rod · UNIQUE Fork Tower Magic Chest · Attack cycles 35 White/Black spells; Item casts Return', keywords: 'weapon rod wonder wand fork tower magic return 35 spell cycle battle-usable', spoilerKeywords: 'Exdeath', badge: 'Unique' },
  { id: 'item-wep-defender', name: 'Defender', subtitle: 'Knight Sword · ATK 99 · Parries & Battle-Usable Protect (not consumed) · Fork Tower Power Chest', keywords: 'weapon sword defender fork tower protect battle-usable parry', badge: 'Weapon' },
  { id: 'item-wep-flame-rod', name: 'Flame Rod / Frost Rod / Thunder Rod', subtitle: 'Elemental Rods · +50% Element · Use in battle breaks for AoE Firaga / Blizzaga / Thundaga!', keywords: 'weapon rod flame frost thunder poison rod staff of light battle-usable break karnak fire sale 187 gil', badge: 'Battle-Usable' },
  { id: 'item-wep-excalipoor', name: 'Excalipoor', subtitle: 'Sword · Deals 1 damage · Guaranteed drop from World 2 11F Transformed Gilgamesh (#272)', keywords: 'weapon sword excalipoor joke 1 damage gilgamesh 11f throw', spoilerKeywords: 'Castle Exdeath', badge: 'Missable' },
  { id: 'item-wep-spear', name: 'Spear', subtitle: 'Spear · ATK 25 · Permanently missable rare steal from Shell Bear (#072) illusion basement!', keywords: 'weapon spear shell bear 072 missable rare steal illusion basement', spoilerKeywords: 'Castle Exdeath', badge: 'Missable' },

  // Iconic Armor & Accessories
  { id: 'item-arm-ribbon', name: 'Ribbon', subtitle: 'Helm · DEF 12 · All Stats +5 · Blocks 8+ Ailments · Karnak B3 / Regole World 3 Free / Pyramid 8F / Void Forest', keywords: 'armor helm ribbon status immune karnak b3 regole free pyramid void forest dancer freelancer', spoilerKeywords: 'Interdimensional Rift', badge: 'Armor' },
  { id: 'item-arm-mirage-vest', name: 'Mirage Vest', subtitle: 'Body · DEF 14 · Auto-Image at battle start · Phantom Village Chocobo Tour / Oiseaurare steal', keywords: 'armor body mirage vest chocobo tour phantom village oiseaurare tonberry image', badge: 'Armor' },
  { id: 'item-arm-rainbow-dress', name: 'Rainbow Dress', subtitle: 'Body · DEF 18 · Boosts Dancer Sword Dance to 50% · Void Castle / Parthenope steal', keywords: 'armor body rainbow dress sword dance 50% dancer phoenix tower parthenope', spoilerKeywords: 'Interdimensional Rift', badge: 'Armor' },
  { id: 'item-acc-red-slippers', name: 'Red Slippers', subtitle: 'Accessory · DEF 11 · Boosts Dancer Sword Dance to 50% · Void Castle / Cherie steal', keywords: 'accessory red slippers sword dance 50% dancer phoenix tower', spoilerKeywords: 'Interdimensional Rift', badge: 'Accessory' },
  { id: 'item-arm-lamias-tiara', name: "Lamia's Tiara", subtitle: 'Helm · MAG +3 · Blocks Confuse · Boosts Sword Dance to 50% · Phantom Village / Lamia steal', keywords: 'armor helm lamia tiara sword dance 50% phantom village ronka', badge: 'Armor' },
  { id: 'item-arm-gold-hairpin', name: 'Gold Hairpin', subtitle: 'Helm · HALVES ALL MP COSTS! · Barrier Tower / Pyramid 8F', keywords: 'armor helm gold hairpin half mp barrier tower pyramid mimic', spoilerKeywords: 'Famed Mimic Gogo', badge: 'Armor' },
  { id: 'item-arm-bone-mail', name: 'Bone Mail', subtitle: 'Body · DEF 30 (Highest!) · Undead status · Drakenvale hidden bone pile', keywords: 'armor body bone mail undead def 30 drakenvale necromancer', badge: 'Armor' },
  { id: 'item-acc-hermes-sandals', name: "Hermes' Sandals", subtitle: 'Accessory · Auto-Haste · Blocks Sleep/Paralyze/Slow/Stop · Phantom Village Hidden Shop (50,000g)', keywords: 'accessory hermes sandals auto haste phantom village hidden shop void castle cherie', spoilerKeywords: 'Interdimensional Rift', badge: 'Accessory' },
  { id: 'item-acc-coral-ring', name: 'Coral Ring', subtitle: 'Accessory · Absorbs Water & Nulls Fire · Mandatory for Superboss #300 Tidal Wave!', keywords: 'accessory coral ring water absorb tidal wave istory phantom village hidden shop', spoilerKeywords: 'Shinryu Interdimensional Rift', badge: 'Accessory' },
  { id: 'item-acc-flame-ring', name: 'Flame Ring', subtitle: 'Accessory · Absorbs Fire & Nulls Ice · Great Sea Trench / Istory / Phantom Village', keywords: 'accessory flame ring fire absorb istory phantom village great sea trench', spoilerKeywords: 'Omega', badge: 'Accessory' },
  { id: 'item-acc-thiefs-gloves', name: "Thief's Gloves", subtitle: 'Accessory · Doubles Steal rate (40% -> 80%) · Fire-Powered Ship Engine Room chest', keywords: 'accessory thief gloves steal 80% fire powered ship sekhmet genji', spoilerKeywords: 'Necrophobe', badge: 'Accessory' },
  { id: 'item-acc-kornago-gourd', name: 'Kornago Gourd', subtitle: 'Accessory · Raises Catch threshold 1/8 -> 1/2 HP · Quelb quest & Omniscient rare steal', keywords: 'accessory kornago gourd catch beastmaster quelb omniscient fork tower', badge: 'Accessory' },
  { id: 'item-acc-kaiser-knuckles', name: 'Kaiser Knuckles', subtitle: 'Accessory · STR +5 · +50 Barehanded ATK · Great Sea Trench B8 / Steel Fist drop', keywords: 'accessory kaiser knuckles barehanded monk +50 atk great sea trench steel fist', badge: 'Accessory' },
  { id: 'item-con-elixir', name: 'Elixir', subtitle: 'Consumable · Full HP/MP · Feeds Phoenix Tower Magic Pots (1 Elixir = 100 ABP in Pixel Remaster)', keywords: 'consumable elixir magic pot 100 abp phoenix tower goliath tonic phantom village', badge: 'Item' },
  { id: 'item-con-dark-matter', name: 'Dark Matter', subtitle: 'Mix Catalyst · Shadowflare / Antilixir / Dark Breath · 100% drop from Prototype #056', keywords: 'consumable dark matter mix shadowflare prototype pyramid', badge: 'Mix Item' },
  { id: 'item-key-magic-lamp', name: 'Magic Lamp', subtitle: 'Key Item · 0-MP Reusable Summon Lamp · Istory Falls top of waterfall (World 3 Boko)', keywords: 'key item magic lamp summon bahamut leviathan odin istory falls waterfall boko 0 mp', badge: 'Key Item' },
  { id: 'item-key-omega-badge', name: 'Superboss Machine Badge', spoilerName: 'Omega Badge', subtitle: 'Key Item · 100% drop from Void Cave Superboss #299', keywords: 'key item superboss machine badge 299 ultimate machine', spoilerKeywords: 'Omega Badge Omega Interdimensional Rift', badge: 'Key Item' },
  { id: 'item-key-dragon-seal', name: 'Dragon Seal', subtitle: 'Key Item · 100% drop from Final Floor Superboss #300', keywords: 'key item dragon seal 300 ultimate dragon ragnarok', spoilerKeywords: 'Shinryu Interdimensional Rift', badge: 'Key Item' },
];

const QUICK_JUMP_IDS: readonly string[] = [
  'search-walkthrough-step-06-karnak-ship-escape',
  'search-walkthrough-step-09-meteorites-world1-cutoff',
  'search-walkthrough-step-13-surgate-xezat-barrier',
  'search-walkthrough-step-16-world2-dark-castle',
  'search-walkthrough-step-20-island-shrine-fork-tower',
  'search-walkthrough-step-24-rift-final-floor',
  'search-ability-rapid-fire',
  'search-ability-dual-wield',
  'search-ability-dualcast',
  'search-mix-blessed-kiss',
  'search-spell-spell-blue-mighty-guard',
  'search-spell-spell-song-romeos-ballad',
  'search-item-item-acc-genji-gloves',
  'search-item-item-wep-chicken-knife',
  'search-sealed-sealed-masamune',
  'search-piano-piano-1-tule',
  'search-shop-shop-phantom-village',
  'search-bestiary-228',
  'search-bestiary-272',
  'search-bestiary-299',
  'search-bestiary-300',
  'search-bestiary-302',
  'search-ach-ach-management-laborer',
  'search-ach-ach-master-of-v',
];

const BESTIARY_EXTRA_SPOILER_KEYWORDS: Readonly<Record<string, string>> = {
  'bestiary-087': "Exdeath's Soul Kuza Castle",
  'bestiary-272': 'Castle Exdeath 11F Gilgamesh Genji Helm',
  'bestiary-273': 'Exdeath Castle Exdeath 13F',
  'bestiary-285': 'Famed Mimic Gogo Mime Sunken Walse',
  'bestiary-293': 'Halicarnassus Dimension Castle Interdimensional Rift',
  'bestiary-295': 'Interdimensional Rift Final Floor Gilgamesh Genji Shield',
  'bestiary-296': 'Necrophobe Interdimensional Rift Final Floor Area 4',
  'bestiary-298': 'Interdimensional Rift Necrophobe Gilgamesh Genji Armor',
  'bestiary-299': 'Omega Interdimensional Rift Cave Superboss Omega Badge',
  'bestiary-300': 'Shinryu Interdimensional Rift Final Floor Ragnarok Superboss',
  'bestiary-301': 'Exdeath Interdimensional Rift Final Boss',
  'bestiary-302': 'Neo Exdeath Interdimensional Rift Final Boss',
};

function buildDocuments(): readonly SearchDocument[] {
  const docs: SearchDocument[] = [];

  // 1. Walkthrough (24 stops)
  for (const step of WALKTHROUGH_STEPS) {
    const safeBossNames = (step.bossCards ?? []).map((b) => sanitizeSafeText(b.name));
    const spoilerBossNames = (step.bossCards ?? [])
      .map((b) => b.spoilerName)
      .filter((n): n is string => Boolean(n));
    const missTag =
      step.missableChestCount > 0 ? ` · ${step.missableChestCount} missable chests` : '';
    const extraSpoiler = [
      step.spoilerActTitle ?? '',
      step.spoilerTitle ?? '',
      ...spoilerBossNames,
      step.id === 'step-15-great-forest-of-moore' ? "Krile Galuf's sacrifice Galuf dies" : '',
      step.id === 'step-16-world2-dark-castle' ? 'Castle Exdeath Exdeath' : '',
      step.id === 'step-17-world3-tycoon-library-moore' ? 'Merged World' : '',
      step.id === 'step-22-rift-desert-forest-cave' ? 'Interdimensional Rift Omega' : '',
      step.id === 'step-23-rift-castle' ? 'Interdimensional Rift Dimension Castle Halicarnassus' : '',
      step.id === 'step-24-rift-final-floor' ? 'Interdimensional Rift Necrophobe Shinryu Exdeath Neo Exdeath' : '',
    ]
      .filter(Boolean)
      .join(' ');

    docs.push({
      id: `search-walkthrough-${step.id}`,
      kind: 'walkthrough',
      title: `Step ${step.order}: ${sanitizeSafeText(step.title)}`,
      ...(step.spoilerTitle ? { spoilerTitle: `Step ${step.order}: ${step.spoilerTitle}` } : {}),
      subtitle: `${sanitizeSafeText(step.location)} · ${step.cumulativeChests}/215 chests · ${step.cumulativeHiddenItems}/56 hidden${missTag}`,
      keywords: sanitizeSafeText(
        [
          step.actTitle,
          step.worldTag,
          step.location,
          step.summary,
          step.isOneTimeDungeon ? 'one-time dungeon missable ponr' : '',
          step.gate ? `${step.gate.title} ${step.gate.warning}` : '',
          ...safeBossNames,
          ...step.pickupChecks.map((p) => p.label),
          ...(step.inlineShops ?? []).map((s) => s.town),
        ]
          .filter(Boolean)
          .join(' '),
      ),
      ...(extraSpoiler ? { spoilerKeywords: extraSpoiler } : {}),
      view: 'walkthrough',
      anchorId: step.id,
      badge: step.isOneTimeDungeon ? 'One-Time Cutoff' : `Act ${step.act}`,
    });
  }

  // 2. Bestiary (all 302 entries from cold-load-safe bestiaryMeta.ts)
  for (const [no, id, name, isMissable, isRare] of BESTIARY_SUMMARY_ROWS) {
    const safeName = sanitizeSafeText(name);
    const spoilerName = BESTIARY_SPOILER_NAMES[id];
    const extraSpoiler = BESTIARY_EXTRA_SPOILER_KEYWORDS[id];
    const num = Number(no);
    const isBoss = num >= 229;
    const tags = [
      isBoss ? 'Boss' : 'Enemy',
      isMissable ? 'ONE-RUN MISSABLE' : '',
      isRare ? 'Rare Spawn' : '',
    ].filter(Boolean);

    docs.push({
      id: `search-bestiary-${no}`,
      kind: 'bestiary',
      title: `#${no} ${safeName}`,
      ...(spoilerName ? { spoilerTitle: `#${no} ${spoilerName}` } : {}),
      subtitle: tags.join(' · '),
      keywords: sanitizeSafeText(
        [
          no,
          `#${no}`,
          safeName,
          isBoss ? 'boss' : 'monster enemy',
          isMissable ? 'missable ponr cutoff' : '',
          isRare ? 'rare encounter spawn' : '',
          no === '203' ? 'stingray mighty guard control 1/16 sea' : '',
          no === '228' ? 'mover 199 abp 150000 gil zeninage final floor' : '',
          no === '238' ? 'iron claw karnak escape cur nakk kill order death claw' : '',
          no === '262' ? 'genji gloves steal xezat fleet enkidu' : '',
          no === '272' ? 'genji helm steal 11f empty chest excalipoor' : '',
          no === '295' ? 'genji shield steal turn 1 final floor' : '',
          no === '298' ? 'genji armor steal necrophobe 10000 hp' : '',
        ]
          .filter(Boolean)
          .join(' '),
      ),
      ...(spoilerName || extraSpoiler
        ? { spoilerKeywords: [spoilerName ?? '', extraSpoiler ?? ''].filter(Boolean).join(' ') }
        : {}),
      view: 'bestiary',
      anchorId: id,
      badge: isMissable ? 'Missable' : isBoss ? 'Boss' : `#${no}`,
    });
  }

  // 3. Items, Genji Steals, 12 Sealed Weapons, Chicken Knife vs Brave Blade & Battle-Usable Rods
  for (const item of ICONIC_ITEM_SUMMARIES) {
    docs.push({
      id: `search-item-${item.id}`,
      kind: 'item',
      title: sanitizeSafeText(item.name),
      ...(item.spoilerName ? { spoilerTitle: item.spoilerName } : {}),
      subtitle: sanitizeSafeText(item.subtitle),
      keywords: sanitizeSafeText(`${item.name} ${item.subtitle} ${item.keywords}`),
      ...(item.spoilerKeywords ? { spoilerKeywords: item.spoilerKeywords } : {}),
      view: 'chests',
      anchorId: item.id,
      badge: item.badge,
    });
  }

  for (const sw of SEALED_WEAPONS) {
    const legacyAlias =
      sw.name === 'Magus Rod'
        ? "Wizard's Rod"
        : sw.name === 'Gaia Bell'
          ? 'Earth Bell'
          : '';
    docs.push({
      id: `search-sealed-${sw.id}`,
      kind: 'item',
      title: `${sw.name} (Sealed Weapon · Tier ${sw.tier})`,
      subtitle: `${sw.weaponType} · ATK ${sw.atk} · ${sanitizeSafeText(sw.effect)}`,
      keywords: sanitizeSafeText(
        `kuza castle 12 sealed weapons fabled weapons tablet ${sw.name} ${legacyAlias} ${sw.weaponType} ${sw.effect} ${sw.priorityNote}`,
      ),
      view: 'chests',
      anchorId: sw.id,
      badge: `Tier ${sw.tier}`,
    });
  }

  docs.push({
    id: 'search-item-chicken-vs-brave',
    kind: 'item',
    title: 'Chicken Knife vs. Brave Blade (Moore Choice)',
    subtitle: 'Exact Pixel Remaster formulas, Brave Blade recovery & Rapid Fire escape bypass',
    keywords: sanitizeSafeText(
      `chicken knife brave blade moore village choice formula escape v1.0.7 recover rapid fire ${CHICKEN_VS_BRAVE.recommendation}`,
    ),
    view: 'chests',
    anchorId: 'chicken-vs-brave',
    badge: 'Guide',
  });

  // 4. All 107 Magic Spells, Summons, Blue Magic & Bard Songs
  const schoolNames = {
    white: 'White Magic',
    black: 'Black Magic',
    time: 'Time Magic',
    summon: 'Summon Magic',
    blue: 'Blue Magic',
    song: 'Bard Song',
  } as const;

  for (const spell of MAGIC_SPELLS) {
    const schoolLabel = schoolNames[spell.school];
    docs.push({
      id: `search-spell-${spell.id}`,
      kind: 'spell',
      title: `${sanitizeSafeText(spell.name)} (${schoolLabel} · ${spell.mp} MP)`,
      ...(spell.spoilerName
        ? { spoilerTitle: `${spell.spoilerName} (${schoolLabel} · ${spell.mp} MP)` }
        : {}),
      subtitle: sanitizeSafeText(spell.source),
      keywords: sanitizeSafeText(
        [
          spell.name,
          schoolLabel,
          `${spell.mp} mp`,
          spell.source,
          spell.fallbackSource ?? '',
          spell.requiresControlOrReflect ?? '',
          spell.effect,
          spell.recovery === 'permanent-missable' ? 'missable ponr' : '',
          spell.name === 'Catoblepas' ? 'shoat' : '',
        ]
          .filter(Boolean)
          .join(' '),
      ),
      ...(spell.name === 'Mighty Guard' || spell.name === 'Roulette' || spell.name === 'Level 2 Old'
        ? { spoilerKeywords: 'Shinryu Interdimensional Rift' }
        : spell.name === 'Doom' || spell.name === 'Level 3 Flare'
          ? { spoilerKeywords: 'Exdeath Castle Exdeath' }
          : {}),
      view: 'magic',
      anchorId: spell.id,
      badge: spell.recovery === 'permanent-missable' ? 'Missable' : schoolLabel,
    });
  }

  // 5. All 16 Town & Hidden Shops
  for (const shop of TOWN_SHOPS) {
    const stockNames = [
      ...shop.weapons.map((w) => w.name),
      ...shop.armor.map((a) => a.name),
      ...shop.items.map((it) => it.name),
      ...shop.magic.map((m) => m.name),
    ];
    docs.push({
      id: `search-shop-${shop.id}`,
      kind: 'shop',
      title: `${sanitizeSafeText(shop.town)} Shop`,
      subtitle: `${shop.region} · ${shop.weapons.length}W / ${shop.armor.length}A / ${shop.items.length}I / ${shop.magic.length}M${shop.isMissable ? ' · MISSABLE' : ''}`,
      keywords: sanitizeSafeText(
        [
          shop.town,
          shop.region,
          shop.availabilityNote ?? '',
          shop.isMissable ? 'missable shop ponr fire sale' : '',
          'shop vendor merchant buy gil',
          ...stockNames,
        ]
          .filter(Boolean)
          .join(' '),
      ),
      view: 'magic',
      anchorId: shop.id,
      badge: shop.isMissable ? 'Missable' : shop.region,
    });
  }

  // 6. All Chest Locations, 8 Pianos & 4 Tablets
  for (const loc of CHEST_LOCATIONS) {
    const counts: string[] = [];
    if (loc.chestCount > 0) counts.push(`${loc.chestCount} chests`);
    if (loc.hiddenItemCount > 0) counts.push(`${loc.hiddenItemCount} hidden`);
    const countLabel = counts.join(' · ');

    docs.push({
      id: `search-chest-${loc.id}`,
      kind: 'chest',
      title: `${sanitizeSafeText(loc.name)} (${countLabel})`,
      ...(loc.spoilerName ? { spoilerTitle: `${loc.spoilerName} (${countLabel})` } : {}),
      subtitle:
        loc.missableChestCount > 0 || loc.missableHiddenCount > 0
          ? `World ${loc.world} · PERMANENTLY MISSABLE (${loc.missableChestCount}C / ${loc.missableHiddenCount}H)`
          : `World ${loc.world} · Revisitable`,
      keywords: sanitizeSafeText(
        [
          loc.name,
          'chest treasure hidden item detector 215 56',
          loc.missableChestCount > 0 ? 'missable one-time ponr' : 'revisitable',
          ...loc.notableLoot,
          loc.notes,
        ]
          .filter(Boolean)
          .join(' '),
      ),
      ...(loc.spoilerName ? { spoilerKeywords: loc.spoilerName } : {}),
      view: 'chests',
      anchorId: loc.id,
      badge: loc.missableChestCount > 0 ? 'Missable' : `W${loc.world}`,
    });
  }

  for (const piano of PIANOS) {
    docs.push({
      id: `search-piano-${piano.id}`,
      kind: 'chest',
      title: `Piano #${piano.order}: ${piano.town}`,
      subtitle: `${piano.worldsAccessible} · ${piano.exactSpot}`,
      keywords: sanitizeSafeText(
        `piano maestro 8 pianos ${piano.town} ${piano.exactSpot} ${piano.worldsAccessible} ${piano.rewardNote}`,
      ),
      view: 'chests',
      anchorId: piano.id,
      badge: `Piano ${piano.order}/8`,
    });
  }

  for (const tab of TABLETS_GUIDE) {
    docs.push({
      id: `search-tablet-${tab.id}`,
      kind: 'chest',
      title: `Tablet #${tab.order} (${tab.element}): ${tab.location}`,
      subtitle: sanitizeSafeText(tab.unlocksNote),
      keywords: sanitizeSafeText(
        `tablet kuza castle sealed weapons ${tab.element} ${tab.location} ${tab.unlocksNote} ${tab.warning ?? ''}`,
      ),
      view: 'chests',
      anchorId: tab.id,
      badge: `Tablet ${tab.order}/4`,
    });
  }

  // 7. All 22 PR Jobs & 4 GBA Advance Bonus Jobs
  for (const job of JOB_CLASSES) {
    const abpTag =
      job.totalAbp > 0 ? `${job.totalAbp.toLocaleString('en-US')} ABP` : 'Auto-Master';
    docs.push({
      id: `search-job-${job.id}`,
      kind: 'job',
      title: `${job.name} (${job.crystal} · ${abpTag})`,
      subtitle: sanitizeSafeText(job.role),
      keywords: sanitizeSafeText(
        [
          job.name,
          job.crystal,
          `${job.totalAbp} abp`,
          `${TOTAL_MASTER_ABP} abp management laborer`,
          job.role,
          job.equippableWeapons,
          job.equippableArmor,
          job.freelancerInheritance,
          job.synergies,
          ...job.innatePassives,
          ...job.abpLevels.map((lv) => lv.ability),
        ].join(' '),
      ),
      ...(job.id === 'job-mime' ? { spoilerKeywords: 'Famed Mimic Gogo' } : {}),
      view: 'jobs',
      anchorId: job.id,
      badge: abpTag,
    });

    // 8a. Index EVERY Job Ability under kind='ability'
    for (const lv of job.abpLevels) {
      const abSlug = lv.ability
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const docId = `search-ability-${abSlug}`;
      if (!docs.some((d) => d.id === docId)) {
        docs.push({
          id: docId,
          kind: 'ability',
          title: `${lv.ability} (${job.name} Lv.${lv.level} · ${lv.cumulativeAbp} ABP)`,
          subtitle: sanitizeSafeText(lv.effect),
          keywords: sanitizeSafeText(
            `ability ${lv.kind} ${lv.ability} ${job.name} ${lv.abp} ${lv.cumulativeAbp} abp ${lv.effect} ${lv.innate ? 'innate passive freelancer mime' : ''}`,
          ),
          ...(lv.ability === 'Spellblade Lv. 5' || lv.ability === 'Rapid Fire'
            ? { spoilerKeywords: 'Omega Shinryu' }
            : {}),
          view: 'jobs',
          anchorId: job.id,
          badge: job.name,
        });
      }
    }
  }

  for (const gbaJob of GBA_BONUS_JOBS) {
    const slug = gbaJob.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    docs.push({
      id: `search-job-gba-${slug}`,
      kind: 'job',
      title: gbaJob.name,
      subtitle: sanitizeSafeText(gbaJob.abilities),
      keywords: sanitizeSafeText(
        `gba advance bonus job sealed temple absent pixel remaster ${gbaJob.name} ${gbaJob.unlock} ${gbaJob.abilities} ${gbaJob.note}`,
      ),
      ...(gbaJob.name.includes('Necromancer') ? { spoilerKeywords: 'Enuo Sealed Temple' } : {}),
      view: 'jobs',
      anchorId: 'gba-bonus-jobs',
      badge: 'GBA Only',
    });
  }

  // 8b. Sub-Ability Reference: All Mix Recipes, Gaia Terrains, Ranger Animals, Dances & Spellblades
  for (const mix of MIX_RECIPES) {
    const slug = mix.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    docs.push({
      id: `search-mix-${slug}`,
      kind: 'ability',
      title: `Mix: ${mix.name} (${mix.ingredients})`,
      subtitle: sanitizeSafeText(mix.effect),
      keywords: sanitizeSafeText(
        `chemist mix recipe ${mix.category} ${mix.name} ${mix.ingredients} ${mix.effect} ${mix.name === 'Blessed Kiss' ? 'kiss of blessing berserk' : ''}`,
      ),
      view: 'jobs',
      anchorId: 'sub-ability-mix',
      badge: 'Mix',
    });
  }

  docs.push({
    id: 'search-ability-gaia-terrains',
    kind: 'ability',
    title: `Geomancer Gaia Terrain Table (${GAIA_TERRAINS.length} Terrains)`,
    subtitle: '0-MP terrain attacks scaling at Lv. 0 / 11 / 21 / 51 (Stalactite, Cave-In, Wind Slash, Twister)',
    keywords: sanitizeSafeText(
      `geomancer gaia terrain table ${GAIA_TERRAINS.map((g) => `${g.terrain} ${g.spells}`).join(' ')}`,
    ),
    view: 'jobs',
    anchorId: 'sub-ability-gaia',
    badge: 'Gaia',
  });

  docs.push({
    id: 'search-ability-ranger-animals',
    kind: 'ability',
    title: `Ranger Animals Table (${RANGER_ANIMALS.length} Level Bands)`,
    subtitle: 'Mysidian Rabbit, Squirrel, Nightingale, Falcon, Wild Boar, and Unicorn (Lv. 60+ full heal)',
    keywords: sanitizeSafeText(
      `ranger animals ${RANGER_ANIMALS.map((a) => `${a.name} ${a.effect}`).join(' ')}`,
    ),
    view: 'jobs',
    anchorId: 'sub-ability-animals',
    badge: 'Animals',
  });

  docs.push({
    id: 'search-ability-dancer-dances',
    kind: 'ability',
    title: `Dancer Dance Rolls (${DANCER_DANCES.length} Dances — 50% Sword Dance Boost)`,
    subtitle: "Tempting Tango, Mystery Waltz, Jitterbug Duet & 4x Sword Dance (Lamia's Tiara / Rainbow Dress / Red Slippers)",
    keywords: sanitizeSafeText(
      `dancer dance sword dance 50% ${DANCER_DANCES.map((d) => `${d.name} ${d.effect}`).join(' ')}`,
    ),
    view: 'jobs',
    anchorId: 'sub-ability-dance',
    badge: 'Dance',
  });

  docs.push({
    id: 'search-ability-spellblade-table',
    kind: 'ability',
    title: `Mystic Knight Spellblade Reference (${SPELLBLADE_NOTES.length} Tiers)`,
    subtitle: 'Pixel Remaster MP costs (Sleep 2, Break 8, Bio 3), 4x weakness bonus & Break vs. Odin',
    keywords: sanitizeSafeText(
      `mystic knight spellblade ${SPELLBLADE_NOTES.map((s) => `${s.spell} ${s.effect}`).join(' ')}`,
    ),
    spoilerKeywords: 'Omega',
    view: 'jobs',
    anchorId: 'sub-ability-spellblade',
    badge: 'Spellblade',
  });

  // 9. All 39 Achievements & 6 Edition Deltas
  for (const ach of ACHIEVEMENTS) {
    const achSpoiler = [
      ach.spoilerName ?? '',
      ach.spoilerDescription ?? '',
      ach.id === 'ach-whole-new-realm' ? "Galuf's World" : '',
      ach.id === 'ach-powers-bequeathed' ? "Krile Galuf's sacrifice" : '',
      ach.id === 'ach-the-return-home' ? 'Exdeath Castle Exdeath Merged World' : '',
      ach.id === 'ach-four-hearts-together' ? 'Neo Exdeath Interdimensional Rift' : '',
      ach.id === 'ach-ultimate-machine' ? 'Omega Interdimensional Rift' : '',
      ach.id === 'ach-ultimate-dragon' ? 'Shinryu Interdimensional Rift' : '',
      ach.id === 'ach-master-mimic' ? 'Famed Mimic Gogo' : '',
    ]
      .filter(Boolean)
      .join(' ');

    docs.push({
      id: `search-ach-${ach.id}`,
      kind: 'achievement',
      title: sanitizeSafeText(ach.name),
      ...(ach.spoilerName ? { spoilerTitle: ach.spoilerName } : {}),
      subtitle: `${ach.psGrade}${ach.xboxGamerscore !== null ? ` · ${ach.xboxGamerscore}G` : ' · PS4/Steam Only'} · ${sanitizeSafeText(ach.description)}`,
      keywords: sanitizeSafeText(
        [
          ach.name,
          ach.psGrade,
          ach.description,
          ach.category,
          ach.howToUnlock,
          ach.missable ? 'missable' : '',
          'trophy achievement steam ps4 xbox gamerscore',
        ]
          .filter(Boolean)
          .join(' '),
      ),
      ...(achSpoiler ? { spoilerKeywords: achSpoiler } : {}),
      view: 'achievements',
      anchorId: ach.id,
      badge: ach.psGrade,
    });
  }

  for (const delta of EDITION_DELTAS) {
    docs.push({
      id: `search-delta-${delta.id}`,
      kind: 'achievement',
      title: `Edition Comparison: ${sanitizeSafeText(delta.topic)}`,
      subtitle: 'Pixel Remaster vs. GBA Advance',
      keywords: sanitizeSafeText(
        `${delta.topic} ${delta.pixelRemaster} ${delta.gbaAdvance} edition difference gba advance sealed temple cloister of the dead`,
      ),
      ...(delta.spoilerGbaAdvance ? { spoilerKeywords: delta.spoilerGbaAdvance } : {}),
      view: 'achievements',
      anchorId: delta.id,
      badge: 'Editions',
    });
  }

  // 10. Isolated GBA Advance Bonus Postgame Guide (via lightweight gbaBonusMeta.ts)
  for (const entry of GBA_BONUS_SEARCH_SUMMARIES) {
    docs.push({
      id: `search-${entry.id}`,
      kind: 'gba-bonus',
      title: sanitizeSafeText(entry.title),
      ...(entry.spoilerTitle ? { spoilerTitle: entry.spoilerTitle } : {}),
      subtitle: sanitizeSafeText(entry.subtitle),
      ...(entry.spoilerSubtitle ? { spoilerSubtitle: entry.spoilerSubtitle } : {}),
      keywords: sanitizeSafeText(entry.keywords),
      ...(entry.spoilerKeywords ? { spoilerKeywords: entry.spoilerKeywords } : {}),
      view: 'gba-bonus',
      anchorId: entry.anchorId,
      badge: entry.badge,
    });
  }

  return docs;
}

export const SEARCH_DOCUMENTS: readonly SearchDocument[] = buildDocuments();

interface IndexedEntry {
  doc: SearchDocument;
  resolved: SearchDocument;
  titleLower: string;
  subtitleLower: string;
  haystack: string;
}

const indexCache: {
  safe?: readonly IndexedEntry[];
  full?: readonly IndexedEntry[];
} = {};

const quickJumpCache: {
  safe?: readonly SearchDocument[];
  full?: readonly SearchDocument[];
} = {};

function normalizeQuotes(text: string): string {
  return text.replace(/[\u2018\u2019]/g, "'");
}

function getIndexed(spoilerSafe: boolean): readonly IndexedEntry[] {
  const key = spoilerSafe ? 'safe' : 'full';
  const cached = indexCache[key];
  if (cached) return cached;

  const built: IndexedEntry[] = SEARCH_DOCUMENTS.map((doc) => {
    const resolvedTitle = !spoilerSafe && doc.spoilerTitle ? doc.spoilerTitle : doc.title;
    const resolvedSubtitle =
      !spoilerSafe && doc.spoilerSubtitle ? doc.spoilerSubtitle : doc.subtitle;
    const resolved: SearchDocument =
      resolvedTitle === doc.title && resolvedSubtitle === doc.subtitle
        ? doc
        : { ...doc, title: resolvedTitle, subtitle: resolvedSubtitle };
    const titleLower = normalizeQuotes(resolvedTitle).toLowerCase();
    const subtitleLower = normalizeQuotes(resolvedSubtitle).toLowerCase();
    const extraSpoiler = !spoilerSafe && doc.spoilerKeywords ? ` ${doc.spoilerKeywords}` : '';
    const haystack = normalizeQuotes(
      `${titleLower} ${subtitleLower} ${doc.keywords.toLowerCase()}${extraSpoiler.toLowerCase()}`,
    );
    return { doc, resolved, titleLower, subtitleLower, haystack };
  });

  indexCache[key] = built;
  return built;
}

function getQuickJumps(spoilerSafe: boolean): readonly SearchDocument[] {
  const key = spoilerSafe ? 'safe' : 'full';
  const cached = quickJumpCache[key];
  if (cached) return cached;

  const byId = new Map<string, SearchDocument>();
  for (const entry of getIndexed(spoilerSafe)) {
    byId.set(entry.doc.id, entry.resolved);
  }
  const picks: SearchDocument[] = [];
  for (const id of QUICK_JUMP_IDS) {
    const match = byId.get(id);
    if (match) picks.push(match);
  }
  quickJumpCache[key] = picks;
  return picks;
}

export function searchGuide(
  query: string,
  spoilerSafe: boolean,
  limit = 24,
): SearchDocument[] {
  const cap = Math.max(1, limit);
  const normalized = normalizeQuotes(query.trim()).toLowerCase();
  if (!normalized) {
    return getQuickJumps(spoilerSafe).slice(0, cap);
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const indexed = getIndexed(spoilerSafe);
  const scored: { item: SearchDocument; score: number }[] = [];

  for (const entry of indexed) {
    let matchedAll = true;
    for (const token of tokens) {
      if (!entry.haystack.includes(token)) {
        matchedAll = false;
        break;
      }
    }
    if (!matchedAll) continue;

    let score = 0;
    if (entry.titleLower === normalized) score += 100;
    else if (entry.titleLower.startsWith(normalized)) score += 60;
    else if (entry.titleLower.includes(normalized)) score += 40;
    if (entry.subtitleLower.includes(normalized)) score += 20;

    for (const token of tokens) {
      if (entry.titleLower.includes(token)) score += 15;
      else if (entry.subtitleLower.includes(token)) score += 8;
      else score += 4;
    }

    scored.push({ item: entry.resolved, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, cap).map((entry) => entry.item);
}
