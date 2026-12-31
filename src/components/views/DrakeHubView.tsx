import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Package,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievementsAndEditions';
import { BESTIARY_COUNT, BESTIARY_SUMMARY_ROWS } from '../../data/bestiaryMeta';
import { CHEST_LOCATIONS, PIANOS, SEALED_WEAPONS } from '../../data/chestsAndCollectibles';
import { JOB_CLASSES, TOTAL_MASTER_ABP } from '../../data/jobsAndAbilities';
import { MAGIC_SPELLS } from '../../data/magicAndShops';
import { PLAYSTYLE_META, evaluateGate, getPlaystyleSummary } from '../../data/progressIds';
import {
  TOTAL_CHESTS,
  TOTAL_HIDDEN_ITEMS,
  TOTAL_MISSABLE_CHESTS,
  TOTAL_MISSABLE_HIDDEN,
  WALKTHROUGH_STEPS,
} from '../../data/walkthrough';
import type { ActiveView, GuidePlatform, PlaystyleMode, WorldTag } from '../../types/guide';
import { PlaystyleSelect } from '../ui/PlaystyleSelect';
import { SpoilerText } from '../ui/SpoilerText';
import { ThreeWorldsRouteSchematic } from '../ui/ThreeWorldsRouteSchematic';
import { WindDrakeCrest } from '../ui/WindDrakeCrest';

const US_NUMBER = new Intl.NumberFormat('en-US');
const GENJI_STEAL_PICKUP_IDS = [
  'pickup-genji-gloves',
  'pickup-11f-empty-chest-genji-helm',
  'pickup-genji-shield',
  'pickup-genji-armor',
] as const;

interface DrakeHubViewProps {
  checked: Record<string, boolean>;
  playstyle: PlaystyleMode;
  spoilerSafe: boolean;
  platform: GuidePlatform;
  onChangePlaystyle: (mode: PlaystyleMode) => void;
  onChangePlatform: (platform: GuidePlatform) => void;
  onNavigate: (view: ActiveView, targetId?: string) => void;
}

const WORLD_ORDER: readonly {
  tag: WorldTag;
  worldNum: 1 | 2 | 3 | 4;
  safeLabel: string;
  spoilerLabel: string;
  pillClass: string;
  progressClass: string;
  safeDetail: string;
  spoilerDetail: string;
}[] = [
  {
    tag: 'world-1',
    worldNum: 1,
    safeLabel: 'World 1 (Wind/Water/Fire/Earth)',
    spoilerLabel: "World 1 (Bartz's World)",
    pillClass: 'world-1',
    progressClass: 'ff5-progress-emerald',
    safeDetail:
      'Wind Shrine, Ship Graveyard, Walse Tower (Shiva), Karnak 10-Min Escape (15 ch + Iron Claw), Library, Ronka Ruins.',
    spoilerDetail:
      'Wind Shrine, Ship Graveyard, Walse Tower (Shiva), Karnak 10-Min Escape (15 ch + Iron Claw), Library, Ronka Ruins.',
  },
  {
    tag: 'world-2',
    worldNum: 2,
    safeLabel: 'World 2 (Second Realm)',
    spoilerLabel: "World 2 (Galuf's World)",
    pillClass: 'world-2',
    progressClass: 'ff5-progress-crystal',
    safeDetail:
      "Big Bridge, Bal, Drakenvale, Xezat's Fleet (Genji Gloves), Barrier Tower, Catoblepas, Forest of Moore & Final Citadel (11F empty chest).",
    spoilerDetail:
      "Big Bridge, Bal, Drakenvale, Xezat's Fleet (Genji Gloves), Barrier Tower, Catoblepas, Forest of Moore & Castle Exdeath (Carbuncle + Genji Helm).",
  },
  {
    tag: 'world-3',
    worldNum: 3,
    safeLabel: 'World 3 (4 Tablets & 12 Weapons)',
    spoilerLabel: 'World 3 (Merged World)',
    pillClass: 'world-3',
    progressClass: 'ff5-progress-sky',
    safeDetail:
      'Pyramid of Moore, Island Shrine, Fork Tower (Flare/Holy Cutoff), Great Sea Trench, Istory Falls, Phantom Village, Phoenix Tower & Sunken Tower.',
    spoilerDetail:
      'Pyramid of Moore, Island Shrine, Fork Tower (Flare/Holy Cutoff), Great Sea Trench, Istory Falls, Phantom Village, Phoenix Tower & Sunken Walse (Gogo).',
  },
  {
    tag: 'rift',
    worldNum: 4,
    safeLabel: 'Final Domain & Superbosses',
    spoilerLabel: 'Interdimensional Rift',
    pillClass: 'world-rift',
    progressClass: 'ff5-progress-crimson',
    safeDetail:
      '22 chests, final 2 Genji steals (Shield & Armor), 199-ABP Movers, 2 roaming/chest superbosses & final showdown.',
    spoilerDetail:
      '22 chests, Genji Shield (#295) & Genji Armor (#298), 199-ABP Movers, Omega (#299), Shinryu (#300) & Neo Exdeath (#302).',
  },
];

export function DrakeHubView({
  checked,
  playstyle,
  spoilerSafe,
  platform,
  onChangePlaystyle,
  onChangePlatform,
  onNavigate,
}: DrakeHubViewProps) {
  const orderedSteps = useMemo(
    () => [...WALKTHROUGH_STEPS].sort((a, b) => a.order - b.order),
    [],
  );

  const activeSummary = useMemo(
    () => getPlaystyleSummary(playstyle, checked),
    [playstyle, checked],
  );

  const currentStep = useMemo(
    () => orderedSteps.find((s) => !checked[s.checkId]) ?? orderedSteps[orderedSteps.length - 1],
    [orderedSteps, checked],
  );

  const nextGate = useMemo(() => {
    for (const step of orderedSteps) {
      if (!step.gate) continue;
      const res = evaluateGate(step.gate, playstyle, checked);
      if (res.remainingIds.length > 0) {
        return {
          step,
          title: step.gate.title,
          remaining: res.remainingIds.length,
          isPermanentPonr: step.gate.isPermanentPonr,
        };
      }
    }
    return null;
  }, [orderedSteps, playstyle, checked]);

  const metrics = useMemo(() => {
    const stepsDone = orderedSteps.filter((s) => Boolean(checked[s.checkId])).length;
    const totalChests = CHEST_LOCATIONS.reduce((sum, loc) => sum + loc.chestCount, 0);
    const chestsDone = CHEST_LOCATIONS.reduce(
      (sum, loc) => sum + (checked[loc.id] ? loc.chestCount : 0),
      0,
    );
    const missableChestsTotal = CHEST_LOCATIONS.reduce(
      (sum, loc) => sum + loc.missableChestCount,
      0,
    );
    const missableChestsDone = CHEST_LOCATIONS.reduce(
      (sum, loc) => sum + (checked[loc.id] ? loc.missableChestCount : 0),
      0,
    );

    const totalHidden = CHEST_LOCATIONS.reduce((sum, loc) => sum + loc.hiddenItemCount, 0);
    const hiddenDone = CHEST_LOCATIONS.reduce(
      (sum, loc) => sum + (checked[loc.id] ? loc.hiddenItemCount : 0),
      0,
    );
    const missableHiddenTotal = CHEST_LOCATIONS.reduce(
      (sum, loc) => sum + loc.missableHiddenCount,
      0,
    );
    const missableHiddenDone = CHEST_LOCATIONS.reduce(
      (sum, loc) => sum + (checked[loc.id] ? loc.missableHiddenCount : 0),
      0,
    );

    const bestiaryDone = BESTIARY_SUMMARY_ROWS.filter(([, id]) => Boolean(checked[id])).length;
    const missableBestiary = BESTIARY_SUMMARY_ROWS.filter(([, , , isMissable]) => isMissable);
    const missableBestiaryDone = missableBestiary.filter(([, id]) => Boolean(checked[id])).length;

    const genjiDone = GENJI_STEAL_PICKUP_IDS.filter((id) => Boolean(checked[id])).length;

    const pianosDone = PIANOS.filter((p) => Boolean(checked[p.id])).length;
    const weaponsDone = SEALED_WEAPONS.filter((w) => Boolean(checked[w.id])).length;

    const blueSpells = MAGIC_SPELLS.filter((s) => s.school === 'blue');
    const blueDone = blueSpells.filter((s) => Boolean(checked[s.id])).length;

    const spellsDone = MAGIC_SPELLS.filter((s) => Boolean(checked[s.id])).length;
    const jobsDone = JOB_CLASSES.filter((j) => Boolean(checked[j.checkId])).length;
    const achievementsDone = ACHIEVEMENTS.filter((a) => Boolean(checked[a.checkId])).length;

    return {
      stepsDone,
      totalChests,
      chestsDone,
      missableChestsTotal,
      missableChestsDone,
      totalHidden,
      hiddenDone,
      missableHiddenTotal,
      missableHiddenDone,
      bestiaryDone,
      missableBestiaryTotal: missableBestiary.length,
      missableBestiaryDone,
      genjiDone,
      genjiTotal: GENJI_STEAL_PICKUP_IDS.length,
      pianosDone,
      weaponsDone,
      blueDone,
      blueTotal: blueSpells.length,
      spellsDone,
      jobsDone,
      achievementsDone,
    };
  }, [orderedSteps, checked]);

  const worldBreakdown = useMemo(() => {
    return WORLD_ORDER.map((w) => {
      const stepsInWorld = orderedSteps.filter((s) => s.worldTag === w.tag);
      const doneInWorld = stepsInWorld.filter((s) => Boolean(checked[s.checkId])).length;
      const locsInWorld = CHEST_LOCATIONS.filter((l) => l.world === w.worldNum);
      const chestsInWorld = locsInWorld.reduce((sum, l) => sum + l.chestCount, 0);
      const missableChestsInWorld = locsInWorld.reduce((sum, l) => sum + l.missableChestCount, 0);
      const hiddenInWorld = locsInWorld.reduce((sum, l) => sum + l.hiddenItemCount, 0);
      return {
        ...w,
        stepsDone: doneInWorld,
        stepsTotal: stepsInWorld.length,
        chestsInWorld,
        missableChestsInWorld,
        hiddenInWorld,
      };
    });
  }, [orderedSteps, checked]);

  const watchCards: readonly {
    key: string;
    title: string;
    done: number;
    total: number;
    detail: string;
    view: ActiveView;
    anchorId?: string;
    progressClass: string;
    urgent: boolean;
  }[] = [
    {
      key: 'missable-chests',
      title: `Missable Chests (${TOTAL_MISSABLE_CHESTS}) & Hidden (${TOTAL_MISSABLE_HIDDEN})`,
      done: metrics.missableChestsDone + metrics.missableHiddenDone,
      total: metrics.missableChestsTotal + metrics.missableHiddenTotal,
      detail: spoilerSafe
        ? 'Karnak 10-Min (15) · Ronka (12) · W2 Citadel + 11F Empty Chest (15) · Moore Fire (9) · Tycoon (5 ch / 9 hid) · Walse (1 ch / 6 hid) · Fork Tower (4).'
        : 'Karnak 10-Min (15) · Ronka (12) · Castle Exdeath + 11F Empty Chest (15) · Moore Fire (9) · Tycoon (5 ch / 9 hid) · Walse (1 ch / 6 hid) · Fork Tower (4).',
      view: 'chests',
      anchorId: 'missable-chests',
      progressClass: 'ff5-progress-crimson',
      urgent: true,
    },
    {
      key: 'missable-bestiary',
      title: 'One-Run Missable Bestiary',
      done: metrics.missableBestiaryDone,
      total: metrics.missableBestiaryTotal,
      detail:
        'Torna Canal (#191–192), Iron Claw (#238 kill 3 Cur Nakks first!), Shiva (#235), Barrier Tower, Catoblepas, Carbuncle & all 6 Fork Tower foes.',
      view: 'bestiary',
      anchorId: 'missable-bestiary',
      progressClass: 'ff5-progress-crimson',
      urgent: true,
    },
    {
      key: 'genji-steals',
      title: '4 Gilgamesh Genji Steals',
      done: metrics.genjiDone,
      total: metrics.genjiTotal,
      detail: spoilerSafe
        ? "Gloves (#262 Xezat's Fleet) → Helm (#272 W2 11F morphed) → Shield (#295 Final solo) → Armor (#298 Final boss assist). Open the 11F empty chest!"
        : "Gloves (#262 Xezat's Fleet) → Helm (#272 Castle Exdeath 11F morphed) → Shield (#295 Rift solo) → Armor (#298 Necrophobe). Open 11F empty chest!",
      view: 'bestiary',
      anchorId: 'genji-steals',
      progressClass: 'ff5-progress-crimson',
      urgent: true,
    },
    {
      key: 'pianos',
      title: '8 Pianos (Piano Maestro)',
      done: metrics.pianosDone,
      total: PIANOS.length,
      detail:
        'Tule, Carwen, Karnak, Jachol, Crescent, Regole, Moore & Phantom Village. All 8 remain accessible in World 3 (Tule IS revisitable!).',
      view: 'chests',
      anchorId: 'pianos',
      progressClass: 'ff5-progress-crystal',
      urgent: false,
    },
    {
      key: 'sealed-weapons',
      title: '12 Sealed Weapons (4 Tablets)',
      done: metrics.weaponsDone,
      total: SEALED_WEAPONS.length,
      detail:
        'Unseal 3 per Tablet at Kuza Castle: Masamune & Wizard\'s/Magus Rod S-Tier first, plus Excalibur, Sage\'s Staff, Sasuke\'s Katana & Apollo\'s Harp.',
      view: 'chests',
      anchorId: 'sealed-weapons',
      progressClass: 'ff5-progress-crystal',
      urgent: false,
    },
    {
      key: 'blue-magic',
      title: `30 Blue Magic (0 Permanently Missable)`,
      done: metrics.blueDone,
      total: metrics.blueTotal,
      detail:
        'Every Blue Magic spell has a World 3 or final-area fallback (Mighty Guard from Stingray near Phoenix Tower). Grab early windows for smoother combat.',
      view: 'magic',
      anchorId: 'blue-magic',
      progressClass: 'ff5-progress-sky',
      urgent: false,
    },
  ];

  const sectionCards = [
    {
      view: 'walkthrough' as const,
      title: 'Chronological Walkthrough',
      icon: Compass,
      count: `${metrics.stepsDone} / ${orderedSteps.length} stops`,
      value: metrics.stepsDone,
      max: orderedSteps.length,
      note: '24 verified stops across World 1, World 2, World 3 & the Finale with Point of No Return gates, inline shops, and boss cards.',
    },
    {
      view: 'chests' as const,
      title: `${TOTAL_CHESTS} Chests, 12 Weapons & 8 Pianos`,
      icon: Package,
      count: `${metrics.chestsDone}/${metrics.totalChests} chests · ${metrics.hiddenDone}/${metrics.totalHidden} hidden`,
      value: metrics.chestsDone + metrics.hiddenDone,
      max: metrics.totalChests + metrics.totalHidden,
      note: `All ${TOTAL_CHESTS} PR chests (${TOTAL_MISSABLE_CHESTS} missable), ${TOTAL_HIDDEN_ITEMS} hidden (${TOTAL_MISSABLE_HIDDEN} missable), 12 Sealed Weapons, Chicken vs. Brave Blade, 8 Pianos & Items Catalog.`,
    },
    {
      view: 'jobs' as const,
      title: '22 Jobs, ABP Tables & Mix/Gaia',
      icon: Swords,
      count: `${metrics.jobsDone} / ${JOB_CLASSES.length} jobs`,
      value: metrics.jobsDone,
      max: JOB_CLASSES.length,
      note: `Interactive Crystal Matrix (${US_NUMBER.format(TOTAL_MASTER_ABP)} ABP total), level-by-level ABP tables, Chemist Mix, Geomancer Gaia, Animals, Dances & 4 GBA bonus jobs.`,
    },
    {
      view: 'magic' as const,
      title: 'Magic, 30 Blue Magic & Shops',
      icon: Sparkles,
      count: `${metrics.spellsDone} / ${MAGIC_SPELLS.length} spells`,
      value: metrics.spellsDone,
      max: MAGIC_SPELLS.length,
      note: 'All 107 PR entries (18 White, 18 Black, 18 Time, 15 Summons, 30 Blue Magic, 8 Bard Songs) plus every W1/W2/W3 town & Phantom Village hidden shop.',
    },
    {
      view: 'bestiary' as const,
      title: 'Bestiary Tracker (302 PR)',
      icon: BookOpen,
      count: `${metrics.bestiaryDone} / ${BESTIARY_COUNT} entries`,
      value: metrics.bestiaryDone,
      max: BESTIARY_COUNT,
      note: 'Full #001–#302 PR roster (228 normal + 74 bosses), 4 Genji steals banner, Blue Magic tags, rare spawns & shared-bestiary persistence notes.',
    },
    {
      view: 'achievements' as const,
      title: '39 Trophies & GBA Deltas',
      icon: Trophy,
      count: `${metrics.achievementsDone} / ${ACHIEVEMENTS.length} trophies`,
      value: metrics.achievementsDone,
      max: ACHIEVEMENTS.length,
      note: 'All 39 PS4/Steam trophies (1P/4G/12S/22B = 1,350 pts) vs. 38 Xbox (1,000G), Management Laborer warning & PR vs. GBA Advance Sealed Temple deltas.',
    },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Hero Wind Drake & Four-Crystal Observatory */}
      <section className="ff5-window overflow-hidden">
        <div className="ff5-window-header px-3.5 py-5 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <WindDrakeCrest className="h-12 w-12 shrink-0" decorative={false} />
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-200">
                  Wind Drake &amp; Four-Crystal Observatory · Zero-Missable Ledger
                </p>
                <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Final Fantasy V · Wind Drake 100% Guide
                </h1>
                <p className="max-w-2xl text-xs leading-relaxed text-emerald-100 sm:text-sm">
                  Pixel Remaster baseline tracking all {TOTAL_CHESTS} canonical chests (
                  {TOTAL_MISSABLE_CHESTS} missable), {TOTAL_HIDDEN_ITEMS} hidden items (
                  {TOTAL_MISSABLE_HIDDEN} missable), {BESTIARY_COUNT} bestiary entries,{' '}
                  {JOB_CLASSES.length} jobs ({US_NUMBER.format(TOTAL_MASTER_ABP)} ABP),{' '}
                  {MAGIC_SPELLS.length} spells &amp; songs, 8 Pianos, 12 Sealed Weapons, 4 Genji
                  steals, and {ACHIEVEMENTS.length} trophies—with GBA Advance Sealed Temple deltas.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Guide edition notes"
              >
                {(
                  [
                    ['pixel-remaster', 'Pixel Remaster'],
                    ['gba-advance', 'GBA Advance'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={platform === key}
                    onClick={() => onChangePlatform(key)}
                    className={`ff5-rail-btn text-xs ${platform === key ? 'ff5-rail-btn-active' : ''}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Resume & Progress Row */}
          <div className="mt-5 grid gap-4 border-t border-amber-200/25 pt-4 lg:grid-cols-3">
            <div className="space-y-1.5 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-100">
                <span className="font-semibold">
                  Active Goal:{' '}
                  <strong className="text-amber-200">{PLAYSTYLE_META[playstyle].label}</strong>
                </span>
                <span className="font-mono font-bold text-white">
                  {activeSummary.done} / {activeSummary.total} ({activeSummary.percent}%)
                </span>
              </div>
              <progress
                className="ff5-progress ff5-progress-drake ff5-progress-header"
                value={activeSummary.done}
                max={Math.max(activeSummary.total, 1)}
                aria-label="Overall playstyle completion"
              />
              {currentStep && (
                <p className="text-xs text-emerald-100">
                  <strong>Next Stop:</strong> Step #{String(currentStep.order).padStart(2, '0')} —{' '}
                  <SpoilerText
                    safeText={currentStep.title}
                    spoilerText={currentStep.spoilerTitle}
                    spoilerSafe={spoilerSafe}
                  />
                  {nextGate ? (
                    <span className="ml-2 font-mono text-amber-200">
                      · {nextGate.isPermanentPonr ? 'Next Point of No Return' : 'Next Gate'}:{' '}
                      {nextGate.remaining} remaining
                    </span>
                  ) : (
                    <span className="ml-2 font-mono text-emerald-300">
                      · All Cutoff Gates Cleared
                    </span>
                  )}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-start gap-2 lg:justify-end">
              {currentStep && (
                <button
                  type="button"
                  onClick={() => onNavigate('walkthrough', currentStep.id)}
                  className="ff5-btn ff5-btn-primary px-4 py-2.5 text-sm"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Resume Walkthrough</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Permanent Missables & Collectibles Watch Counter */}
        <div className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertTriangle
                className="h-5 w-5 shrink-0 text-rose-700 dark:text-rose-300"
                aria-hidden="true"
              />
              <h2 className="font-display text-base font-bold text-ink">
                Permanent Missables, 4 Genji Steals &amp; Completion Watch
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-secondary dark:text-emerald-200">
              Single-char mastery: <strong className="text-crystal">{US_NUMBER.format(TOTAL_MASTER_ABP)} ABP</strong> · Jobs:{' '}
              <strong className="text-ink">
                {metrics.jobsDone}/{JOB_CLASSES.length}
              </strong>
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {watchCards.map((card) => {
              const cleared = card.done >= card.total && card.total > 0;
              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => onNavigate(card.view, card.anchorId)}
                  className={`flex flex-col gap-2 rounded-lg p-3.5 text-left transition-colors ${
                    cleared
                      ? 'ff5-gate-safe'
                      : card.urgent
                        ? 'ff5-gate-ponr hover:border-teal-700 dark:hover:border-amber-300'
                        : 'ff5-gate-pending hover:border-teal-700 dark:hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-ink">{card.title}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-bold text-ink">
                      {cleared ? (
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-emerald-800 dark:text-emerald-300"
                          aria-hidden="true"
                        />
                      ) : (
                        <ShieldAlert
                          className="h-3.5 w-3.5 text-rose-700 dark:text-rose-300"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {card.done} / {card.total}
                      </span>
                    </span>
                  </div>
                  <progress
                    className={`ff5-progress ff5-progress-sm ${cleared ? 'ff5-progress-emerald' : card.progressClass}`}
                    value={card.done}
                    max={Math.max(card.total, 1)}
                    aria-label={`${card.title} cleared`}
                  />
                  <p className="text-xs leading-relaxed text-ink-secondary">{card.detail}</p>
                </button>
              );
            })}
          </div>

          {/* Pixel Remaster Mechanics & Active Edition Banner */}
          <div className="ff5-drake-banner flex flex-wrap items-start gap-3 rounded-lg p-3.5 text-xs">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-teal-800 dark:text-amber-200"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-bold text-ink">
                Pixel Remaster Baseline: Karnak Timer Pauses in Menus, 0 Missable Blue Magic &amp;
                One-Character 22-Job Mastery ({US_NUMBER.format(TOTAL_MASTER_ABP)} ABP)
              </p>
              <p className="leading-relaxed text-ink-secondary">
                In PR, Karnak&apos;s 10-minute timer pauses in menus and Thief&apos;s{' '}
                <strong className="text-ink">Sprint</strong> stacks with default Run;{' '}
                <strong className="text-ink">Dragoon Jump costs 10 ABP</strong> (560 total);{' '}
                <strong className="text-ink">Tule&apos;s Piano IS revisitable in World 3</strong>;
                and <strong className="text-ink">Management Laborer</strong> requires mastering all
                22 jobs on <strong className="text-ink">one character</strong> (4× ABP Boost does
                NOT disable trophies!).
                {platform === 'gba-advance'
                  ? ` GBA Advance Active: Adds 4 bonus jobs (Gladiator, Cannoneer, Oracle, Necromancer), the post-game Sealed Temple, Cloister of the Dead, and ${
                      spoilerSafe
                        ? '3 bonus superbosses (323-entry Bestiary)'
                        : 'Omega Mk.II, Neo Shinryu & Enuo (323-entry Bestiary)'
                    } — all omitted from Pixel Remaster.`
                  : ' Toggle GBA Advance above anytime for Sealed Temple & 4-bonus-job delta callouts.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Playstyle Goal Cards */}
      <section className="ff5-window p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-ink">
              Choose Your Completion Playstyle
            </h2>
            <p className="text-xs text-ink-muted">
              Scopes Point of No Return cutoff gates and dashboard progress without hiding permanent
              missable warnings.
            </p>
          </div>
        </div>
        <PlaystyleSelect
          value={playstyle}
          onChange={onChangePlaystyle}
          checked={checked}
          variant="cards"
          idPrefix="hub-playstyle"
        />
      </section>

      {/* Interactive 24-Stop 3-World & Rift Progression Schematic */}
      <section
        className="ff5-window p-4 sm:p-5"
        aria-label="Three Worlds and Final Domain 24-Stop Point-of-No-Return schematic"
      >
        <ThreeWorldsRouteSchematic
          steps={orderedSteps}
          checked={checked}
          activeStepId={currentStep?.id}
          spoilerSafe={spoilerSafe}
          onSelectStep={(stepId) => onNavigate('walkthrough', stepId)}
        />
      </section>

      {/* 4-World Checklist & Chest Breakdown */}
      <section className="ff5-window p-4 sm:p-5" aria-label="4-World completion breakdown">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-ink">
            4-World Chest &amp; Route Breakdown
          </h2>
          <span className="font-mono text-xs text-ink-secondary dark:text-emerald-200">
            {metrics.stepsDone} / {orderedSteps.length} stops · {metrics.totalChests} chests ·{' '}
            {metrics.totalHidden} hidden
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {worldBreakdown.map((world) => (
            <div key={world.tag} className="ff5-panel flex flex-col gap-2 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className={`ff5-pill ${world.pillClass}`}>
                  {spoilerSafe ? world.safeLabel : world.spoilerLabel}
                </span>
                <span className="font-mono text-xs font-bold text-ink">
                  {world.stepsDone}/{world.stepsTotal}
                </span>
              </div>
              <progress
                className={`ff5-progress ff5-progress-sm ${world.progressClass}`}
                value={world.stepsDone}
                max={Math.max(world.stepsTotal, 1)}
                aria-label={`${world.safeLabel} stops cleared`}
              />
              <p className="font-mono text-[11px] font-semibold tabular-nums text-ink-secondary dark:text-emerald-200">
                {world.chestsInWorld} chests ({world.missableChestsInWorld} missable) ·{' '}
                {world.hiddenInWorld} hidden
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                {spoilerSafe ? world.safeDetail : world.spoilerDetail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6-Card Section Ledger */}
      <section
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Guide sections overview"
      >
        {sectionCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.view}
              type="button"
              onClick={() => onNavigate(card.view)}
              className="ff5-window flex flex-col gap-2.5 p-4 text-left transition-colors hover:border-teal-700 dark:hover:border-amber-300"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <Icon className="h-4 w-4 text-drake" aria-hidden="true" />
                  <span>{card.title}</span>
                </span>
                <span className="font-mono text-xs font-bold text-drake">{card.count}</span>
              </div>
              <progress
                className="ff5-progress ff5-progress-sm ff5-progress-drake"
                value={card.value}
                max={Math.max(card.max, 1)}
                aria-label={`${card.title} progress`}
              />
              <p className="text-xs leading-relaxed text-ink-secondary">{card.note}</p>
            </button>
          );
        })}
      </section>
    </div>
  );
}
