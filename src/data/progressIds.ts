import type { PlaystyleMode, PreCutoffGate } from '../types/guide';
import { ACHIEVEMENTS } from './achievementsAndEditions';
import { BESTIARY_SPOILER_NAMES, BESTIARY_SUMMARY_ROWS } from './bestiaryMeta';
import { CHEST_LOCATIONS, PIANOS, SEALED_WEAPONS } from './chestsAndCollectibles';
import { JOB_CLASSES, TOTAL_MASTER_ABP } from './jobsAndAbilities';
import { MAGIC_SPELLS } from './magicAndShops';
import { WALKTHROUGH_STEPS } from './walkthrough';

/**
 * Cold-Load-Safe Canonical Progress IDs & Single Production `evaluateGate` / `PLAYSTYLE_META`.
 * Imports ONLY `bestiaryMeta.ts` — NEVER statically imports `bestiary.ts` or `itemsEncyclopedia.ts`.
 */

export interface PlaystyleSummary {
  mode: PlaystyleMode;
  label: string;
  description: string;
  done: number;
  total: number;
  percent: number;
}

export const PLAYSTYLE_META: Record<
  PlaystyleMode,
  { label: string; shortLabel: string; description: string }
> = {
  story: {
    label: 'Story / Casual · Zero Missables',
    shortLabel: 'Story',
    description:
      'All 24 chronological stops plus EVERY permanent missable (90 missable chests, 16 missable hidden items, all 4 Genji steals, Shiva/Catoblepas/Carbuncle, W1/W3 missable Bard Songs, and all 81 one-run missable Bestiary entries) — zero ABP/kill grinding.',
  },
  platinum: {
    label: 'Platinum / Achievements',
    shortLabel: 'Platinum',
    description: `Every requirement for Master of V: all 24 stops, route pickups, 215 chests, 56 hidden items, 8 Pianos, 12 Sealed Weapons, all 22 PR Jobs (${TOTAL_MASTER_ABP.toLocaleString('en-US')} ABP on one character), 30 Blue Magic, 302 Bestiary entries, and all 39 trophies.`,
  },
  '100%': {
    label: 'True 100% Completion',
    shortLabel: 'True 100%',
    description:
      'Everything in Platinum plus all 107 Pixel Remaster Spells & Songs (18 White, 18 Black, 18 Time, 15 Summons, 30 Blue Magic, 8 Bard Songs) — exact 1:1 canonical completion count.',
  },
};

const STEP_CHECK_IDS: readonly string[] = WALKTHROUGH_STEPS.map((step) => step.checkId);
const ALL_PICKUP_IDS: readonly string[] = WALKTHROUGH_STEPS.flatMap((step) =>
  step.pickupChecks.map((pickup) => pickup.id),
);
const STORY_PICKUP_IDS: readonly string[] = WALKTHROUGH_STEPS.flatMap((step) =>
  step.pickupChecks
    .filter(
      (pickup) =>
        pickup.recovery === 'permanent-missable' || pickup.recovery === 'world-cutoff',
    )
    .map((pickup) => pickup.id),
);
const CHEST_LOCATION_IDS: readonly string[] = CHEST_LOCATIONS.map((loc) => loc.id);
const MISSABLE_CHEST_LOCATION_IDS: readonly string[] = CHEST_LOCATIONS.filter(
  (loc) => loc.missableChestCount > 0 || loc.missableHiddenCount > 0,
).map((loc) => loc.id);
const PIANO_IDS: readonly string[] = PIANOS.map((piano) => piano.id);
const PIANO_ID_SET: ReadonlySet<string> = new Set(PIANO_IDS);
const UNIQUE_PICKUP_IDS: readonly string[] = ALL_PICKUP_IDS.filter(
  (id) => !PIANO_ID_SET.has(id),
);
const SEALED_WEAPON_IDS: readonly string[] = SEALED_WEAPONS.map((w) => w.id);
const JOB_CHECK_IDS: readonly string[] = JOB_CLASSES.map((job) => job.checkId);
const BESTIARY_IDS: readonly string[] = BESTIARY_SUMMARY_ROWS.map(([, id]) => id);
const MISSABLE_BESTIARY_IDS: readonly string[] = BESTIARY_SUMMARY_ROWS.filter(
  ([, , , isMissable]) => isMissable,
).map(([, id]) => id);
const ACHIEVEMENT_CHECK_IDS: readonly string[] = ACHIEVEMENTS.map((ach) => ach.checkId);
const BLUE_MAGIC_IDS: readonly string[] = MAGIC_SPELLS.filter(
  (spell) => spell.school === 'blue',
).map((spell) => spell.id);
const MISSABLE_SPELL_IDS: readonly string[] = MAGIC_SPELLS.filter(
  (spell) => spell.recovery === 'permanent-missable' || spell.recovery === 'world-cutoff',
).map((spell) => spell.id);
const MAGIC_SPELL_IDS: readonly string[] = MAGIC_SPELLS.map((spell) => spell.id);
const PERMANENT_PONR_CHECK_IDS: readonly string[] = WALKTHROUGH_STEPS.flatMap((step) =>
  step.gate?.isPermanentPonr ? step.gate.requiredCheckIds : [],
);

export const ALL_PROGRESS_IDS: readonly string[] = [
  ...STEP_CHECK_IDS,
  ...UNIQUE_PICKUP_IDS,
  ...CHEST_LOCATION_IDS,
  ...PIANO_IDS,
  ...SEALED_WEAPON_IDS,
  ...JOB_CHECK_IDS,
  ...BESTIARY_IDS,
  ...ACHIEVEMENT_CHECK_IDS,
  ...MAGIC_SPELL_IDS,
];

export const PROGRESS_ID_SET: ReadonlySet<string> = new Set(ALL_PROGRESS_IDS);
export const TOTAL_TRACKABLES: number = ALL_PROGRESS_IDS.length;

const safeLabelEntries: [string, string][] = [];
const spoilerLabelEntries: [string, string][] = [];

for (const step of WALKTHROUGH_STEPS) {
  safeLabelEntries.push([step.checkId, `Step ${step.order}: ${step.title}`]);
  if (step.spoilerTitle) {
    spoilerLabelEntries.push([step.checkId, `Step ${step.order}: ${step.spoilerTitle}`]);
  }
  for (const pickup of step.pickupChecks) {
    if (!PIANO_ID_SET.has(pickup.id)) {
      safeLabelEntries.push([pickup.id, pickup.label]);
    }
  }
}

for (const loc of CHEST_LOCATIONS) {
  const parts: string[] = [];
  if (loc.chestCount > 0) parts.push(`${loc.chestCount} chests`);
  if (loc.hiddenItemCount > 0) parts.push(`${loc.hiddenItemCount} hidden`);
  const missBits: string[] = [];
  if (loc.missableChestCount > 0) missBits.push(`${loc.missableChestCount} missable chests`);
  if (loc.missableHiddenCount > 0) missBits.push(`${loc.missableHiddenCount} missable hidden`);
  const missTag = missBits.length > 0 ? ` · ${missBits.join(', ')}` : '';
  const suffix = ` (${parts.join(', ')}${missTag})`;
  safeLabelEntries.push([loc.id, `${loc.name}${suffix}`]);
  if (loc.spoilerName) {
    spoilerLabelEntries.push([loc.id, `${loc.spoilerName}${suffix}`]);
  }
}

for (const piano of PIANOS) {
  safeLabelEntries.push([piano.id, `Piano #${piano.order}: ${piano.town}`]);
}

for (const sw of SEALED_WEAPONS) {
  safeLabelEntries.push([sw.id, `${sw.name} (${sw.weaponType} · ATK ${sw.atk})`]);
}

for (const job of JOB_CLASSES) {
  const abpLabel = job.totalAbp > 0 ? `${job.totalAbp.toLocaleString('en-US')} ABP` : 'Auto-Master';
  safeLabelEntries.push([job.checkId, `${job.name} (${job.crystal} · ${abpLabel})`]);
}

for (const [no, id, name] of BESTIARY_SUMMARY_ROWS) {
  safeLabelEntries.push([id, `#${no} ${name}`]);
  const spoilerName = BESTIARY_SPOILER_NAMES[id];
  if (spoilerName) {
    spoilerLabelEntries.push([id, `#${no} ${spoilerName}`]);
  }
}

for (const ach of ACHIEVEMENTS) {
  safeLabelEntries.push([ach.checkId, `${ach.name} (${ach.psGrade})`]);
  if (ach.spoilerName) {
    spoilerLabelEntries.push([ach.checkId, `${ach.spoilerName} (${ach.psGrade})`]);
  }
}

const SCHOOL_LABELS = {
  white: 'White',
  black: 'Black',
  time: 'Time',
  summon: 'Summon',
  blue: 'Blue',
  song: 'Song',
} as const;

for (const spell of MAGIC_SPELLS) {
  safeLabelEntries.push([
    spell.id,
    `${spell.name} (${SCHOOL_LABELS[spell.school]} · ${spell.mp} MP)`,
  ]);
  if (spell.spoilerName) {
    spoilerLabelEntries.push([
      spell.id,
      `${spell.spoilerName} (${SCHOOL_LABELS[spell.school]} · ${spell.mp} MP)`,
    ]);
  }
}

export const PROGRESS_LABEL_BY_ID: Readonly<Record<string, string>> =
  Object.fromEntries(safeLabelEntries);

const SPOILER_LABEL_BY_ID: Readonly<Record<string, string>> =
  Object.fromEntries(spoilerLabelEntries);

export function getProgressLabel(id: string, spoilerSafe: boolean): string {
  if (!spoilerSafe && SPOILER_LABEL_BY_ID[id]) {
    return SPOILER_LABEL_BY_ID[id];
  }
  return PROGRESS_LABEL_BY_ID[id] ?? id;
}

// Story / Casual · Zero Missables ALWAYS includes every permanent missable & PONR check (deduped)
const STORY_IDS: readonly string[] = Array.from(
  new Set([
    ...STEP_CHECK_IDS,
    ...STORY_PICKUP_IDS,
    ...MISSABLE_CHEST_LOCATION_IDS,
    ...MISSABLE_BESTIARY_IDS,
    ...MISSABLE_SPELL_IDS,
    ...PERMANENT_PONR_CHECK_IDS,
  ]),
);

const PLATINUM_IDS: readonly string[] = Array.from(
  new Set([
    ...STEP_CHECK_IDS,
    ...ALL_PICKUP_IDS,
    ...CHEST_LOCATION_IDS,
    ...PIANO_IDS,
    ...SEALED_WEAPON_IDS,
    ...JOB_CHECK_IDS,
    ...BESTIARY_IDS,
    ...ACHIEVEMENT_CHECK_IDS,
    ...BLUE_MAGIC_IDS,
    ...MISSABLE_SPELL_IDS,
  ]),
);

// 1:1 Hub Parity: TRUE_100_IDS equals ALL_PROGRESS_IDS cleanly (zero orphan keys!)
const TRUE_100_IDS: readonly string[] = ALL_PROGRESS_IDS;

const PLAYSTYLE_SETS: Record<PlaystyleMode, ReadonlySet<string>> = {
  story: new Set(STORY_IDS),
  platinum: new Set(PLATINUM_IDS),
  '100%': new Set(TRUE_100_IDS),
};

export function getPlaystyleIds(mode: PlaystyleMode): readonly string[] {
  if (mode === 'story') return STORY_IDS;
  if (mode === 'platinum') return PLATINUM_IDS;
  return TRUE_100_IDS;
}

export function getPlaystyleSummary(
  mode: PlaystyleMode,
  checked: Record<string, boolean>,
): PlaystyleSummary {
  const ids = getPlaystyleIds(mode);
  let done = 0;
  for (const id of ids) {
    if (checked[id] === true) done += 1;
  }
  const total = ids.length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const meta = PLAYSTYLE_META[mode];
  return {
    mode,
    label: meta.label,
    description: meta.description,
    done,
    total,
    percent,
  };
}

export interface GateEvaluation {
  remainingIds: string[];
  completedIds: string[];
  totalCount: number;
  isSafe: boolean;
  enforced: boolean;
}

/**
 * Single production `evaluateGate` shared across WalkthroughView, DrakeHubView & tests.
 * - Permanent PONR gates (`isPermanentPonr` or `recovery === 'permanent-missable'`) enforce ALL
 *   deduplicated `requiredCheckIds` across EVERY playstyle (including Story / Zero Missables).
 * - Deduplicates via `seen` and checks strict `checked[id] === true`.
 */
export function evaluateGate(
  gate: PreCutoffGate | undefined | null,
  mode: PlaystyleMode,
  checked: Readonly<Record<string, boolean>>,
): GateEvaluation {
  if (!gate || gate.requiredCheckIds.length === 0) {
    return {
      remainingIds: [],
      completedIds: [],
      totalCount: 0,
      isSafe: true,
      enforced: false,
    };
  }

  const relevantIds =
    mode === '100%' || gate.isPermanentPonr || gate.recovery === 'permanent-missable'
      ? gate.requiredCheckIds
      : gate.requiredCheckIds.filter((id) => PLAYSTYLE_SETS[mode].has(id));

  if (relevantIds.length === 0) {
    return {
      remainingIds: [],
      completedIds: [],
      totalCount: 0,
      isSafe: true,
      enforced: false,
    };
  }

  const seen = new Set<string>();
  const completedIds: string[] = [];
  const remainingIds: string[] = [];

  for (const id of relevantIds) {
    if (seen.has(id)) continue;
    seen.add(id);
    if (checked[id] === true) {
      completedIds.push(id);
    } else {
      remainingIds.push(id);
    }
  }

  const totalCount = completedIds.length + remainingIds.length;
  return {
    remainingIds,
    completedIds,
    totalCount,
    isSafe: remainingIds.length === 0,
    enforced: totalCount > 0,
  };
}
