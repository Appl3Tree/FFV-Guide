export type ActiveView =
  | 'drakehub'
  | 'walkthrough'
  | 'chests'
  | 'jobs'
  | 'magic'
  | 'bestiary'
  | 'achievements'
  | 'gba-bonus';

export type PlaystyleMode = 'story' | 'platinum' | '100%';
export type GuideTheme = 'dark' | 'light';
export type GuidePlatform = 'pixel-remaster' | 'gba-advance';

export type RecoveryStatus =
  | 'permanent-missable'
  | 'world-cutoff'
  | 'revisitable'
  | 'gba-advance-only';

export type WorldTag = 'world-1' | 'world-2' | 'world-3' | 'rift';

export interface GuidePreferences {
  theme: GuideTheme;
  spoilerSafe: boolean;
  platform: GuidePlatform;
}

export interface PersistedGuideState {
  schemaVersion: 2;
  guideSlug: 'ff5';
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  updatedAt: number;
}

export interface CompanionState {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string;
  updatedAt: number;
}

export type SyncStatus =
  | 'local-only'
  | 'signed-out'
  | 'syncing'
  | 'synced'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  localState: PersistedGuideState;
  cloudState: PersistedGuideState;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export interface BossQuickCard {
  id: string;
  bestiaryNo: string;
  name: string;
  spoilerName?: string;
  hp: string;
  weaknesses: string;
  elementalResistances: string;
  statusVulnerabilities: string;
  recommendedJobs: string;
  stealDropWarning: string;
  tactics: string;
  recovery: RecoveryStatus;
}

export interface InlineShopBuy {
  name: string;
  cost: string;
  note: string;
  priority: 'essential' | 'recommended' | 'optional';
}

export interface InlineShopStop {
  town: string;
  targetShopId?: string;
  shopKinds: string;
  cutoffWarning?: string;
  recommendedBuys: readonly InlineShopBuy[];
  tip?: string;
}

export interface RoutePickupCheck {
  id: string;
  label: string;
  location: string;
  category:
    | 'chest-sweep'
    | 'hidden-item'
    | 'genji-steal'
    | 'missable-bestiary'
    | 'summon'
    | 'song-piano'
    | 'tablet-weapon'
    | 'blue-magic';
  recovery: RecoveryStatus;
  note?: string;
}

export interface PreCutoffGate {
  id: string;
  title: string;
  warning: string;
  recovery: RecoveryStatus;
  isPermanentPonr: boolean;
  requiredCheckIds: readonly string[];
}

export interface WalkthroughStep {
  id: string;
  order: number;
  act: 1 | 2 | 3 | 4;
  actTitle: string;
  spoilerActTitle?: string;
  worldTag: WorldTag;
  title: string;
  spoilerTitle?: string;
  location: string;
  recommendedLevel: string;
  chestDelta: number;
  cumulativeChests: number;
  hiddenItemDelta: number;
  cumulativeHiddenItems: number;
  missableChestCount: number;
  missableHiddenCount: number;
  isOneTimeDungeon?: boolean;
  summary: string;
  directions: readonly string[];
  inlineShops?: readonly InlineShopStop[];
  bossCards?: readonly BossQuickCard[];
  linkedBestiaryNos?: readonly string[];
  linkedSpellIds?: readonly string[];
  linkedChestLocationIds?: readonly string[];
  linkedJobIds?: readonly string[];
  linkedAchievementIds?: readonly string[];
  pickupChecks: readonly RoutePickupCheck[];
  gate?: PreCutoffGate;
  editionNote?: string;
  checkId: string;
}

export interface BestiaryDrop {
  item: string;
  spoilerItem?: string;
  kind: 'drop' | 'steal';
}

export interface BestiaryEntry {
  no: string;
  id: string;
  name: string;
  spoilerName?: string;
  level: number;
  hp: string;
  exp: number;
  gil: number;
  abp: number;
  locations: string;
  weaknesses: string;
  elementalResistances: string;
  statusVulnerabilities: string;
  blueMagic?: string;
  drops: readonly BestiaryDrop[];
  notes: string;
  isBoss?: boolean;
  isMissable?: boolean;
  missableCutoff?: string;
  isRare?: boolean;
  rareRate?: string;
  world: 1 | 2 | 3 | 4;
}

export type ItemCatalogCategory = 'weapon' | 'armor' | 'accessory' | 'consumable' | 'key-item';

export interface ItemEncyclopediaEntry {
  id: string;
  name: string;
  spoilerName?: string;
  category: ItemCatalogCategory;
  subCategory: string;
  stats: string;
  cost: string;
  battleCastSpell?: string;
  effect: string;
  sources: string;
  droppedByNos: readonly string[];
  recovery: RecoveryStatus;
}

export type SpellSchool = 'white' | 'black' | 'time' | 'summon' | 'blue' | 'song';

export interface MagicSpell {
  id: string;
  school: SpellSchool;
  tier?: number;
  mp: number;
  name: string;
  spoilerName?: string;
  source: string;
  fallbackSource?: string;
  cost: string;
  effect: string;
  requiresControlOrReflect?: string;
  recovery: RecoveryStatus;
  recommended: boolean;
}

export interface TownShopEntry {
  id: string;
  town: string;
  spoilerTown?: string;
  world: 1 | 2 | 3;
  region: 'World 1' | 'World 2' | 'World 3 & Hidden';
  availabilityNote?: string;
  isMissable?: boolean;
  weapons: readonly { name: string; cost: number; note?: string }[];
  armor: readonly { name: string; cost: number; note?: string }[];
  items: readonly { name: string; cost: number; note?: string }[];
  magic: readonly { name: string; school: string; cost: number }[];
}

export interface ChestLocation {
  id: string;
  name: string;
  spoilerName?: string;
  world: 1 | 2 | 3 | 4;
  chestCount: number;
  hiddenItemCount: number;
  missableChestCount: number;
  missableHiddenCount: number;
  notableLoot: readonly string[];
  walkthroughStepId: string;
  notes: string;
  recovery: RecoveryStatus;
}

export interface PianoEntry {
  id: string;
  order: number;
  town: string;
  exactSpot: string;
  worldsAccessible: string;
  rewardNote: string;
}

export interface SealedWeaponEntry {
  id: string;
  name: string;
  weaponType: string;
  atk: number;
  tier: 'S' | 'A' | 'B' | 'C';
  effect: string;
  priorityNote: string;
}

export interface JobAbpLevel {
  level: number;
  abp: number;
  cumulativeAbp: number;
  ability: string;
  kind: 'command' | 'passive' | 'equip';
  innate?: boolean;
  effect: string;
}

export interface JobClassEntry {
  id: string;
  name: string;
  crystal: 'Starter' | 'Wind Crystal' | 'Water Crystal' | 'Fire Crystal' | 'Earth Crystal' | 'Sunken Walse';
  totalAbp: number;
  role: string;
  statMods: { str: number; agi: number; sta: number; mag: number };
  equippableWeapons: string;
  equippableArmor: string;
  innatePassives: readonly string[];
  freelancerInheritance: string;
  abpLevels: readonly JobAbpLevel[];
  synergies: string;
  checkId: string;
}

export interface MixRecipeEntry {
  name: string;
  ingredients: string;
  category: 'buff' | 'offense' | 'heal' | 'debuff';
  effect: string;
}

export interface GaiaTerrainEntry {
  terrain: string;
  spells: string;
  locations: string;
}

export interface AnimalEffectEntry {
  name: string;
  minLevel: string;
  effect: string;
}

export interface DanceRollEntry {
  name: string;
  chanceBase: string;
  chanceBoosted: string;
  effect: string;
}

export interface GbaBonusJobEntry {
  name: string;
  unlock: string;
  abilities: string;
  note: string;
}

export interface AchievementEntry {
  id: string;
  name: string;
  spoilerName?: string;
  description: string;
  spoilerDescription?: string;
  category: 'story' | 'jobs' | 'exploration' | 'bestiary' | 'magic' | 'superboss' | 'platinum';
  psGrade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  xboxGamerscore: number | null;
  missable: boolean;
  secret?: boolean;
  howToUnlock: string;
  linkedView: ActiveView;
  linkedAnchor?: string;
  checkId: string;
}

export interface EditionDeltaEntry {
  id: string;
  topic: string;
  pixelRemaster: string;
  gbaAdvance: string;
  spoilerGbaAdvance?: string;
}

export interface SearchDocument {
  id: string;
  kind:
    | 'walkthrough'
    | 'bestiary'
    | 'item'
    | 'spell'
    | 'shop'
    | 'chest'
    | 'job'
    | 'ability'
    | 'achievement'
    | 'gba-bonus';
  title: string;
  spoilerTitle?: string;
  subtitle: string;
  spoilerSubtitle?: string;
  keywords: string;
  spoilerKeywords?: string;
  view: ActiveView;
  anchorId?: string;
  badge?: string;
}
