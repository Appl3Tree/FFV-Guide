import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  Flame,
  Focus,
  Package,
  ShieldAlert,
  Sparkles,
  Sun,
  Swords,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENT_BY_ID } from '../../data/achievementsAndEditions';
import { BESTIARY_SUMMARY_ROWS } from '../../data/bestiaryMeta';
import { CHEST_LOCATION_BY_ID } from '../../data/chestsAndCollectibles';
import { JOB_BY_ID } from '../../data/jobsAndAbilities';
import { SPELL_BY_ID } from '../../data/magicAndShops';
import { PLAYSTYLE_META, evaluateGate, getPlaystyleSummary } from '../../data/progressIds';
import {
  TOTAL_CHESTS,
  TOTAL_HIDDEN_ITEMS,
  TOTAL_MISSABLE_CHESTS,
  TOTAL_MISSABLE_HIDDEN,
  WALKTHROUGH_STEPS,
} from '../../data/walkthrough';
import type { UseWakeLockResult } from '../../hooks/useWakeLock';
import { getScrollBehavior } from '../../lib/scroll';
import { resolveSpoilerText } from '../../lib/spoiler';
import type {
  ActiveView,
  BestiaryEntry,
  GuidePlatform,
  PlaystyleMode,
  RoutePickupCheck,
  WalkthroughStep,
  WorldTag,
} from '../../types/guide';
import { BossQuickCardPanel } from '../ui/BossQuickCardPanel';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { InlineShopPanel } from '../ui/InlineShopPanel';
import { PreCutoffGateCard } from '../ui/PreCutoffGateCard';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { SpoilerText } from '../ui/SpoilerText';

const US_NUMBER = new Intl.NumberFormat('en-US');

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  playstyle: PlaystyleMode;
  focusMode: boolean;
  spoilerSafe: boolean;
  platform: GuidePlatform;
  highlightId?: string | null;
  highlightNonce?: number;
  keepAwake: boolean;
  wakeLock: UseWakeLockResult;
  focusedStepId: string | null;
  onToggleKeepAwake: () => void;
  onChangeFocusedStepId: (stepId: string) => void;
  onToggleChecked: (id: string, value?: boolean) => void;
  onToggleFocusMode: () => void;
  onNavigate: (view: ActiveView, targetId?: string) => void;
}

const WORLD_LABELS: Record<
  WorldTag,
  { safeLabel: string; spoilerLabel: string; className: string }
> = {
  'world-1': { safeLabel: 'World 1', spoilerLabel: "World 1 (Bartz's)", className: 'world-1' },
  'world-2': { safeLabel: 'World 2', spoilerLabel: "World 2 (Galuf's)", className: 'world-2' },
  'world-3': { safeLabel: 'World 3', spoilerLabel: 'Merged World', className: 'world-3' },
  rift: { safeLabel: 'Final Domain', spoilerLabel: 'Interdimensional Rift', className: 'world-rift' },
};

const PICKUP_CATEGORY_LABELS: Record<RoutePickupCheck['category'], string> = {
  'chest-sweep': 'Chest Sweep',
  'hidden-item': 'Hidden Item',
  'genji-steal': 'Genji Steal',
  'missable-bestiary': 'Missable Bestiary',
  summon: 'Summon',
  'song-piano': 'Song / Piano',
  'tablet-weapon': 'Tablet / Weapon',
  'blue-magic': 'Blue Magic',
};

const BESTIARY_META_BY_NO: Readonly<
  Record<
    string,
    readonly [no: string, id: string, name: string, isMissable: boolean, isRare: boolean]
  >
> = Object.fromEntries(BESTIARY_SUMMARY_ROWS.map((row) => [row[0], row]));

export function WalkthroughView({
  checked,
  playstyle,
  focusMode,
  spoilerSafe,
  platform,
  highlightId,
  highlightNonce = 0,
  keepAwake,
  wakeLock,
  focusedStepId,
  onToggleKeepAwake,
  onChangeFocusedStepId,
  onToggleChecked,
  onToggleFocusMode,
  onNavigate,
}: WalkthroughViewProps) {
  const [actFilter, setActFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'remaining' | 'done'>('all');
  const [ponrOnly, setPonrOnly] = useState(false);
  const [pulsedStepId, setPulsedStepId] = useState<string | null>(null);
  const [gateBlockMessage, setGateBlockMessage] = useState<string | null>(null);
  const [gateBlockedStepId, setGateBlockedStepId] = useState<string | null>(null);
  const [bestiaryByNo, setBestiaryByNo] = useState<Readonly<Record<string, BestiaryEntry>> | null>(
    null,
  );
  const [bestiaryLoading, setBestiaryLoading] = useState(false);
  const [openBestiarySteps, setOpenBestiarySteps] = useState<Record<string, boolean>>({});
  const bestiaryRequestedRef = useRef(false);
  const jumpTimerRef = useRef<number | null>(null);
  const focusModeRef = useRef(focusMode);
  focusModeRef.current = focusMode;

  const ensureBestiaryLoaded = useCallback(() => {
    if (bestiaryByNo || bestiaryRequestedRef.current) return;
    bestiaryRequestedRef.current = true;
    setBestiaryLoading(true);
    void import('../../data/bestiary')
      .then((mod) => {
        setBestiaryByNo(mod.BESTIARY_BY_NO);
      })
      .catch(() => {
        bestiaryRequestedRef.current = false;
      })
      .finally(() => {
        setBestiaryLoading(false);
      });
  }, [bestiaryByNo]);

  const orderedSteps = useMemo(
    () => [...WALKTHROUGH_STEPS].sort((a, b) => a.order - b.order),
    [],
  );

  const nextUncheckedIndex = useMemo(() => {
    const idx = orderedSteps.findIndex((s) => !checked[s.checkId]);
    return idx === -1 ? Math.max(orderedSteps.length - 1, 0) : idx;
  }, [orderedSteps, checked]);

  const effectiveFocusedStepId =
    focusedStepId ?? orderedSteps[nextUncheckedIndex]?.id ?? orderedSteps[0]?.id ?? '';

  // Pin active stop when entering Focus Mode without a selected step
  useEffect(() => {
    if (focusMode && !focusedStepId && orderedSteps[nextUncheckedIndex]) {
      onChangeFocusedStepId(orderedSteps[nextUncheckedIndex].id);
    }
  }, [focusMode, focusedStepId, orderedSteps, nextUncheckedIndex, onChangeFocusedStepId]);

  useEffect(() => {
    return () => {
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!highlightId) return;
    const matched = orderedSteps.find((s) => s.id === highlightId || s.checkId === highlightId);
    if (!matched) return;
    onChangeFocusedStepId(matched.id);
    setPulsedStepId(matched.id);
    if (!focusModeRef.current) {
      setActFilter('all');
      setStatusFilter('all');
      setPonrOnly(false);
    }
    const timerId = window.setTimeout(() => {
      document.getElementById(`step-${matched.id}`)?.scrollIntoView({
        behavior: getScrollBehavior(),
        block: 'start',
      });
    }, 40);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce, orderedSteps, onChangeFocusedStepId]);

  const focusedIndex = useMemo(() => {
    const idx = orderedSteps.findIndex((s) => s.id === effectiveFocusedStepId);
    return idx === -1 ? nextUncheckedIndex : idx;
  }, [orderedSteps, effectiveFocusedStepId, nextUncheckedIndex]);

  const focusedStep = orderedSteps[focusedIndex];

  useEffect(() => {
    setGateBlockMessage(null);
    setGateBlockedStepId(null);
  }, [focusedStep?.id, focusMode]);

  useEffect(() => {
    if (!gateBlockMessage || !gateBlockedStepId) return;
    const blockedStep = orderedSteps.find((s) => s.id === gateBlockedStepId);
    if (!blockedStep?.gate) {
      setGateBlockMessage(null);
      setGateBlockedStepId(null);
      return;
    }
    const gateEval = evaluateGate(blockedStep.gate, playstyle, checked);
    if (gateEval.isSafe) {
      setGateBlockMessage(null);
      setGateBlockedStepId(null);
    } else {
      const count = gateEval.remainingIds.length;
      const nextMessage = `Resolve ${count} remaining gate ${count === 1 ? 'item' : 'items'} before clearing ${blockedStep.gate.title}.`;
      if (nextMessage !== gateBlockMessage) {
        setGateBlockMessage(nextMessage);
      }
    }
  }, [gateBlockMessage, gateBlockedStepId, orderedSteps, playstyle, checked]);

  const playstyleSummary = useMemo(
    () => getPlaystyleSummary(playstyle, checked),
    [playstyle, checked],
  );

  const completedStepCount = useMemo(
    () => orderedSteps.filter((s) => Boolean(checked[s.checkId])).length,
    [orderedSteps, checked],
  );

  const nextOpenGate = useMemo(() => {
    for (const step of orderedSteps) {
      if (!step.gate) continue;
      const result = evaluateGate(step.gate, playstyle, checked);
      if (result.remainingIds.length > 0) {
        return { step, gate: step.gate, remaining: result.remainingIds.length };
      }
    }
    return null;
  }, [orderedSteps, playstyle, checked]);

  const visibleSteps = useMemo(() => {
    if (focusMode && focusedStep) {
      return [focusedStep];
    }
    return orderedSteps.filter((step) => {
      if (actFilter !== 'all' && step.act !== actFilter) return false;
      const done = Boolean(checked[step.checkId]);
      if (statusFilter === 'remaining' && done) return false;
      if (statusFilter === 'done' && !done) return false;
      if (
        ponrOnly &&
        !step.isOneTimeDungeon &&
        !step.gate?.isPermanentPonr &&
        step.missableChestCount === 0 &&
        step.missableHiddenCount === 0
      ) {
        return false;
      }
      return true;
    });
  }, [focusMode, focusedStep, orderedSteps, actFilter, statusFilter, ponrOnly, checked]);

  function jumpToStep(stepId: string) {
    onChangeFocusedStepId(stepId);
    setPulsedStepId(stepId);
    if (!focusMode) {
      setActFilter('all');
      setStatusFilter('all');
      setPonrOnly(false);
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
      }
      jumpTimerRef.current = window.setTimeout(() => {
        jumpTimerRef.current = null;
        document.getElementById(`step-${stepId}`)?.scrollIntoView({
          behavior: getScrollBehavior(),
          block: 'start',
        });
      }, 30);
    } else {
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    }
  }

  function checkStepGate(step: WalkthroughStep): boolean {
    if (!step.gate) return true;
    const gateEval = evaluateGate(step.gate, playstyle, checked);
    if (!gateEval.isSafe) {
      const count = gateEval.remainingIds.length;
      setGateBlockedStepId(step.id);
      setGateBlockMessage(
        `Resolve ${count} remaining gate ${count === 1 ? 'item' : 'items'} before clearing ${step.gate.title}.`,
      );
      document.getElementById(`gate-${step.gate.id}`)?.scrollIntoView({
        behavior: getScrollBehavior(),
        block: 'center',
      });
      return false;
    }
    return true;
  }

  function handleToggleStepComplete(step: WalkthroughStep, stepDone: boolean) {
    if (!stepDone && !checkStepGate(step)) {
      return;
    }
    setGateBlockMessage(null);
    setGateBlockedStepId(null);
    onToggleChecked(step.checkId);
  }

  function handleCompleteAndAdvance(step: WalkthroughStep) {
    if (!checkStepGate(step)) {
      return;
    }
    setGateBlockMessage(null);
    setGateBlockedStepId(null);
    if (!checked[step.checkId]) {
      onToggleChecked(step.checkId, true);
    }
    const next = orderedSteps[focusedIndex + 1];
    if (next) {
      onChangeFocusedStepId(next.id);
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    }
  }

  return (
    <div className="space-y-5">
      {/* Companion Control Bar */}
      <section className="ff5-window overflow-hidden">
        <div className="ff5-window-header flex flex-wrap items-center justify-between gap-3 px-3.5 py-4 sm:px-5">
          <div className="space-y-1">
            <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
              Chronological 100% Walkthrough
            </h1>
            <p className="text-xs text-emerald-100 sm:text-sm">
              24 verified stops · {TOTAL_CHESTS} chests ({TOTAL_MISSABLE_CHESTS} missable) ·{' '}
              {TOTAL_HIDDEN_ITEMS} hidden items ({TOTAL_MISSABLE_HIDDEN} missable) · live PONR
              gates, boss cards &amp; lazy-loaded Bestiary dossiers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!focusMode && !focusedStepId && orderedSteps[nextUncheckedIndex]) {
                  onChangeFocusedStepId(orderedSteps[nextUncheckedIndex].id);
                }
                onToggleFocusMode();
              }}
              aria-pressed={focusMode}
              className={`ff5-rail-btn ${focusMode ? 'ff5-rail-btn-active' : ''}`}
            >
              <Focus className="h-4 w-4" aria-hidden="true" />
              <span>{focusMode ? 'Focus Mode: ON' : 'Focus Mode'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleKeepAwake}
              disabled={!wakeLock.supported && !keepAwake}
              aria-pressed={keepAwake}
              className={`ff5-rail-btn ${wakeLock.status === 'active' ? 'ff5-rail-btn-active' : ''}`}
              title={
                !wakeLock.supported
                  ? 'Screen Wake Lock is not supported in this browser'
                  : wakeLock.status === 'error' && wakeLock.error
                    ? wakeLock.error
                    : 'Keep your device screen awake while playing'
              }
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span>
                {!wakeLock.supported
                  ? 'Awake Unsupported'
                  : wakeLock.status === 'active'
                    ? 'Screen Awake: ON'
                    : keepAwake && wakeLock.status === 'error'
                      ? 'Awake Unavailable'
                      : 'Keep Screen Awake'}
              </span>
            </button>
          </div>
        </div>

        {/* Progress & Live Next PONR Gate Strip */}
        <div className="space-y-3 p-4 sm:p-5">
          {keepAwake && wakeLock.status === 'error' && wakeLock.error && (
            <p
              role="status"
              className="rounded-md border border-amber-700/50 bg-amber-500/15 px-3 py-2 text-xs font-medium text-ink dark:border-amber-300/50 dark:text-amber-100"
            >
              {wakeLock.error}
            </p>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            <div className="ff5-panel min-w-0 space-y-1.5 p-3">
              <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                <span className="font-semibold text-ink-secondary">
                  {PLAYSTYLE_META[playstyle].shortLabel} Progress
                </span>
                <span className="font-mono font-bold text-ink">
                  {playstyleSummary.done} / {playstyleSummary.total} ({playstyleSummary.percent}%)
                </span>
              </div>
              <progress
                className="ff5-progress ff5-progress-drake"
                value={playstyleSummary.done}
                max={Math.max(playstyleSummary.total, 1)}
                aria-label="Active playstyle completion progress"
              />
              <p className="font-mono text-[11px] text-ink-muted">
                Walkthrough Stops: {completedStepCount} / {orderedSteps.length} cleared
              </p>
            </div>

            {nextOpenGate ? (
              <div
                className={`flex min-w-0 flex-col items-start justify-between gap-2 rounded-md p-3 sm:flex-row sm:items-center ${
                  nextOpenGate.gate.isPermanentPonr ? 'ff5-gate-ponr' : 'ff5-gate-pending'
                }`}
              >
                <div className="w-full min-w-0 space-y-0.5 sm:flex-1">
                  <p className="flex items-start gap-1.5 text-xs font-bold text-ink">
                    {nextOpenGate.gate.isPermanentPonr ? (
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300"
                        aria-hidden="true"
                      />
                    ) : (
                      <ShieldAlert
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300"
                        aria-hidden="true"
                      />
                    )}
                    <span className="min-w-0 break-words">
                      {nextOpenGate.gate.isPermanentPonr
                        ? 'Next PONR Cutoff Gate'
                        : 'Next Preparation Gate'}{' '}
                      · {nextOpenGate.remaining} Remaining
                    </span>
                  </p>
                  <p className="break-words text-xs text-ink-secondary sm:truncate">
                    Step #{String(nextOpenGate.step.order).padStart(2, '0')}:{' '}
                    {nextOpenGate.gate.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToStep(nextOpenGate.step.id)}
                  className="ff5-btn ff5-btn-primary shrink-0 px-3 py-1.5 text-xs"
                >
                  Jump to Gate
                </button>
              </div>
            ) : (
              <div className="ff5-gate-safe flex min-w-0 items-center gap-2 rounded-md p-3 text-xs">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-300"
                  aria-hidden="true"
                />
                <span className="min-w-0 font-semibold text-ink">
                  All Point-of-No-Return &amp; Preparation Gates Cleared
                </span>
              </div>
            )}
          </div>

          {/* Focus Mode Step Jumper OR Full-List Filters */}
          {focusMode ? (
            <div className="flex flex-wrap items-center gap-2 border-t ff5-divider pt-3">
              <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:flex-1">
                <button
                  type="button"
                  disabled={focusedIndex <= 0}
                  onClick={() => {
                    const prev = orderedSteps[focusedIndex - 1];
                    if (prev) onChangeFocusedStepId(prev.id);
                  }}
                  className="ff5-btn shrink-0 px-2.5 py-1.5 text-xs"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <label htmlFor="ff5-focus-step-select" className="sr-only">
                  Select active walkthrough stop
                </label>
                <select
                  id="ff5-focus-step-select"
                  value={effectiveFocusedStepId}
                  onChange={(e) => onChangeFocusedStepId(e.target.value)}
                  className="ff5-select w-full min-w-0 max-w-full text-xs sm:w-auto sm:flex-1"
                >
                  {orderedSteps.map((s) => (
                    <option key={s.id} value={s.id}>
                      {`#${String(s.order).padStart(2, '0')} · ${resolveSpoilerText(s.title, s.spoilerTitle, spoilerSafe, false)}${checked[s.checkId] ? ' [Done]' : ''}`}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={focusedIndex >= orderedSteps.length - 1}
                  onClick={() => {
                    const next = orderedSteps[focusedIndex + 1];
                    if (next) onChangeFocusedStepId(next.id);
                  }}
                  className="ff5-btn shrink-0 px-2.5 py-1.5 text-xs"
                >
                  <span>Preview Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  const firstOpen = orderedSteps[nextUncheckedIndex];
                  if (firstOpen) onChangeFocusedStepId(firstOpen.id);
                }}
                className="ff5-btn shrink-0 px-2.5 py-1.5 text-xs"
              >
                <Compass className="h-3.5 w-3.5 text-drake" aria-hidden="true" />
                <span>Jump to Next Unchecked</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t ff5-divider pt-3">
              <div
                className="flex flex-wrap items-center gap-1"
                role="group"
                aria-label="Filter walkthrough by World"
              >
                {(
                  [
                    ['all', 'All Worlds'],
                    [1, 'World 1'],
                    [2, 'World 2'],
                    [3, 'World 3'],
                    [4, spoilerSafe ? 'Finale' : 'Rift'],
                  ] as const
                ).map(([act, label]) => (
                  <button
                    key={String(act)}
                    type="button"
                    aria-pressed={actFilter === act}
                    onClick={() => setActFilter(act)}
                    className={`ff5-btn px-2.5 py-1 text-xs ${actFilter === act ? 'ff5-btn-viridian' : ''}`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter walkthrough by status"
              >
                {(
                  [
                    ['all', 'All'],
                    ['remaining', 'Remaining'],
                    ['done', 'Cleared'],
                  ] as const
                ).map(([st, label]) => (
                  <button
                    key={st}
                    type="button"
                    aria-pressed={statusFilter === st}
                    onClick={() => setStatusFilter(st)}
                    className={`ff5-btn px-2.5 py-1 text-xs ${statusFilter === st ? 'ff5-btn-primary' : ''}`}
                  >
                    {label}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={ponrOnly}
                  onClick={() => setPonrOnly((prev) => !prev)}
                  className={`ff5-btn px-2.5 py-1 text-xs ${ponrOnly ? 'ff5-btn-danger' : ''}`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PONR / Missables</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Step Cards */}
      {visibleSteps.length === 0 ? (
        <div className="ff5-window p-8 text-center">
          <Compass className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
          <p className="mt-2 font-display text-base font-bold text-ink">
            No walkthrough stops match the active filters.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {visibleSteps.map((step) => {
            const stepDone = Boolean(checked[step.checkId]);
            const worldMeta = WORLD_LABELS[step.worldTag];

            const linkedChestLocs = (step.linkedChestLocationIds ?? [])
              .map((id) => CHEST_LOCATION_BY_ID[id])
              .filter((c): c is NonNullable<typeof c> => Boolean(c));

            const normalizedBestiaryNos = (step.linkedBestiaryNos ?? [])
              .map((no) => no.replace(/^#/, '').padStart(3, '0'))
              .filter((no) => Boolean(BESTIARY_META_BY_NO[no]));

            const linkedBestiaryDone = normalizedBestiaryNos.filter((no) => {
              const row = BESTIARY_META_BY_NO[no];
              return row ? Boolean(checked[row[1]]) : false;
            }).length;

            const linkedSpells = (step.linkedSpellIds ?? [])
              .map((id) => SPELL_BY_ID[id])
              .filter((s): s is NonNullable<typeof s> => Boolean(s));

            const linkedJobs = (step.linkedJobIds ?? [])
              .map((id) => JOB_BY_ID[id])
              .filter((j): j is NonNullable<typeof j> => Boolean(j));

            const linkedAchievements = (step.linkedAchievementIds ?? [])
              .map((id) => ACHIEVEMENT_BY_ID[id])
              .filter((a): a is NonNullable<typeof a> => Boolean(a));

            return (
              <article
                key={step.id}
                id={`step-${step.id}`}
                className={`ff5-window overflow-hidden scroll-mt-32 sm:scroll-mt-24 ${
                  pulsedStepId === step.id ? 'ff5-target-highlight' : ''
                }`}
              >
                {/* Step Header */}
                <div className="ff5-window-header px-3.5 py-3.5 sm:px-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-black/35 px-2 py-0.5 font-mono text-xs font-bold text-amber-200">
                          STOP #{String(step.order).padStart(2, '0')}
                        </span>
                        <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-100">
                          {spoilerSafe ? step.actTitle : (step.spoilerActTitle ?? step.actTitle)}
                        </span>
                        <span className={`ff5-pill ${worldMeta.className}`}>
                          {spoilerSafe ? worldMeta.safeLabel : worldMeta.spoilerLabel}
                        </span>
                        {step.isOneTimeDungeon && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-white">
                            <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                            <span>One-Time Dungeon</span>
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                        <SpoilerText
                          safeText={step.title}
                          spoilerText={step.spoilerTitle}
                          spoilerSafe={spoilerSafe}
                        />
                      </h2>
                      <p className="font-mono text-xs text-emerald-100/90">
                        {step.location} · Recommended: {step.recommendedLevel}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 sm:items-end sm:text-right">
                      <div className="flex flex-wrap items-center gap-1.5 rounded bg-black/30 px-2.5 py-1 font-mono text-xs text-emerald-100">
                        <span>
                          <strong className="text-white">
                            {step.cumulativeChests}/{TOTAL_CHESTS}
                          </strong>{' '}
                          ch
                          {step.chestDelta > 0 && ` (+${step.chestDelta})`}
                        </span>
                        <span>·</span>
                        <span>
                          <strong className="text-white">
                            {step.cumulativeHiddenItems}/{TOTAL_HIDDEN_ITEMS}
                          </strong>{' '}
                          hid
                          {step.hiddenItemDelta > 0 && ` (+${step.hiddenItemDelta})`}
                        </span>
                        {step.missableChestCount > 0 && (
                          <span className="rounded bg-amber-300 px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                            {step.missableChestCount}m ch
                          </span>
                        )}
                        {step.missableHiddenCount > 0 && (
                          <span className="rounded bg-rose-400 px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                            {step.missableHiddenCount}m hid
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleStepComplete(step, stepDone)}
                        aria-pressed={stepDone}
                        className={`ff5-rail-btn text-xs ${stepDone ? 'ff5-rail-btn-active' : ''}`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{stepDone ? 'Stop Cleared' : 'Mark Stop Complete'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Step Body */}
                <div className="space-y-4 p-4 sm:p-5">
                  {/* Crimson One-Time Dungeon Banner */}
                  {step.isOneTimeDungeon && (
                    <div
                      role="note"
                      className="ff5-ponr-banner flex items-start gap-2.5 rounded-lg p-3 text-xs"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">
                          ONE-TIME DUNGEON — PERMANENT POINT OF NO RETURN
                        </p>
                        <p className="mt-0.5 leading-relaxed">
                          This dungeon collapses, sinks, or seals permanently once cleared. Confirm
                          every missable chest ({step.missableChestCount} ch), local Bestiary entry,
                          and boss steal before triggering the exit sequence.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Summary */}
                  <p className="text-sm leading-relaxed text-ink-secondary">{step.summary}</p>

                  {/* Numbered Route Directions */}
                  <div className="ff5-panel p-3.5">
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-drake">
                      Route Directions
                    </h3>
                    <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
                      {step.directions.map((line, i) => (
                        <li key={`${step.id}-dir-${i}`}>{line}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Live Pre-Cutoff / PONR Gate */}
                  {step.gate && (
                    <div id={`gate-${step.gate.id}`} className="scroll-mt-32 sm:scroll-mt-24 space-y-2">
                      {gateBlockMessage &&
                        gateBlockedStepId === step.id &&
                        !evaluateGate(step.gate, playstyle, checked).isSafe && (
                          <p
                            role="alert"
                            className="flex items-start gap-2 rounded-md border border-rose-700/60 bg-rose-600/15 px-3 py-2 text-xs font-semibold text-rose-950 dark:border-rose-300/60 dark:bg-rose-500/20 dark:text-rose-100"
                          >
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{gateBlockMessage}</span>
                          </p>
                        )}
                      <PreCutoffGateCard
                        gate={step.gate}
                        playstyle={playstyle}
                        checked={checked}
                        spoilerSafe={spoilerSafe}
                        onToggleChecked={(id) => onToggleChecked(id)}
                      />
                    </div>
                  )}

                  {/* Key Pickups & Route Checks */}
                  {step.pickupChecks.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink-muted">
                        Key Pickups, Genji Steals, Pianos &amp; Milestones ({step.pickupChecks.length})
                      </h3>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {step.pickupChecks.map((pickup) => (
                          <CheckBoxRow
                            key={pickup.id}
                            id={`pickup-${pickup.id}`}
                            checked={Boolean(checked[pickup.id])}
                            onToggle={() => onToggleChecked(pickup.id)}
                            label={pickup.label}
                            monoTag={PICKUP_CATEGORY_LABELS[pickup.category]}
                            badge={<RecoveryBadge status={pickup.recovery} compact />}
                            subtitle={
                              <>
                                <span>{pickup.location}</span>
                                {pickup.note ? <span> — {pickup.note}</span> : null}
                              </>
                            }
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Mid-Combat Boss Quick-Cards */}
                  {step.bossCards && step.bossCards.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-drake">
                        Boss Quick-Cards
                      </h3>
                      <div className="grid gap-3 lg:grid-cols-2">
                        {step.bossCards.map((boss) => (
                          <BossQuickCardPanel
                            key={boss.id}
                            boss={boss}
                            spoilerSafe={spoilerSafe}
                            onJumpToBestiary={(no) => onNavigate('bestiary', no)}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Inline Town & Hidden Shop Panel */}
                  {step.inlineShops && step.inlineShops.length > 0 && (
                    <InlineShopPanel
                      shops={step.inlineShops}
                      onJumpToTown={(shopId) => onNavigate('magic', shopId)}
                    />
                  )}

                  {/* Zero-Redirect Inline Collapsible Walkthrough Dossiers */}
                  <div className="grid gap-2.5 md:grid-cols-2">
                    {linkedChestLocs.length > 0 && (
                      <details className="ff5-details">
                        <summary>
                          <span className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-drake" aria-hidden="true" />
                            <span>
                              Chest &amp; Hidden Sweeps (
                              {linkedChestLocs.filter((c) => Boolean(checked[c.id])).length}/
                              {linkedChestLocs.length} ·{' '}
                              {linkedChestLocs.reduce((acc, c) => acc + c.chestCount, 0)} ch /{' '}
                              {linkedChestLocs.reduce((acc, c) => acc + c.hiddenItemCount, 0)} hid)
                            </span>
                          </span>
                          <ChevronDown
                            className="ff5-details-chevron h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="space-y-2 p-3">
                          {linkedChestLocs.map((loc) => {
                            const tagParts: string[] = [];
                            if (loc.chestCount > 0) tagParts.push(`${loc.chestCount} ch`);
                            if (loc.hiddenItemCount > 0) tagParts.push(`${loc.hiddenItemCount} hid`);
                            if (loc.missableChestCount > 0) {
                              tagParts.push(`${loc.missableChestCount}m ch`);
                            }
                            if (loc.missableHiddenCount > 0) {
                              tagParts.push(`${loc.missableHiddenCount}m hid`);
                            }
                            return (
                              <CheckBoxRow
                                key={loc.id}
                                id={`inline-chest-${step.id}-${loc.id}`}
                                checked={Boolean(checked[loc.id])}
                                onToggle={() => onToggleChecked(loc.id)}
                                compact
                                monoTag={tagParts.join(' · ')}
                                label={resolveSpoilerText(
                                  loc.name,
                                  loc.spoilerName,
                                  spoilerSafe,
                                  false,
                                )}
                                badge={<RecoveryBadge status={loc.recovery} compact />}
                                subtitle={
                                  <>
                                    <span className="block text-ink-secondary">
                                      <strong>Notable:</strong> {loc.notableLoot.join(', ')}
                                    </span>
                                    <span className="block">{loc.notes}</span>
                                  </>
                                }
                              />
                            );
                          })}
                        </div>
                      </details>
                    )}

                    {normalizedBestiaryNos.length > 0 && (
                      <details
                        className="ff5-details"
                        onToggle={(e) => {
                          const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                          setOpenBestiarySteps((prev) =>
                            prev[step.id] === isOpen ? prev : { ...prev, [step.id]: isOpen },
                          );
                          if (isOpen) {
                            ensureBestiaryLoaded();
                          }
                        }}
                      >
                        <summary>
                          <span className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4 text-drake" aria-hidden="true" />
                            <span>
                              Featured Area Bestiary ({linkedBestiaryDone}/
                              {normalizedBestiaryNos.length})
                            </span>
                          </span>
                          <ChevronDown
                            className="ff5-details-chevron h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </summary>
                        {openBestiarySteps[step.id] && (
                          <div className="space-y-2 p-3">
                            {bestiaryLoading && !bestiaryByNo ? (
                              <p className="py-3 text-center font-mono text-xs text-ink-muted">
                                Loading Bestiary dossiers…
                              </p>
                            ) : (
                              normalizedBestiaryNos.map((no) => {
                                const full = bestiaryByNo?.[no];
                                const meta = BESTIARY_META_BY_NO[no];
                                if (!meta) return null;
                                const [entryNo, entryId, safeName, isMissable, isRare] = meta;

                                if (!full) {
                                  return (
                                    <CheckBoxRow
                                      key={entryId}
                                      id={`inline-bestiary-${step.id}-${entryId}`}
                                      checked={Boolean(checked[entryId])}
                                      onToggle={() => onToggleChecked(entryId)}
                                      compact
                                      monoTag={`#${entryNo}`}
                                      label={safeName}
                                      badge={
                                        <span className="inline-flex flex-wrap items-center gap-1.5">
                                          {isMissable && (
                                            <span className="ff5-pill recovery-missable">
                                              Missable
                                            </span>
                                          )}
                                          {isRare && (
                                            <span className="ff5-pill recovery-cutoff">Rare</span>
                                          )}
                                        </span>
                                      }
                                    />
                                  );
                                }

                                return (
                                  <CheckBoxRow
                                    key={full.id}
                                    id={`inline-bestiary-${step.id}-${full.id}`}
                                    checked={Boolean(checked[full.id])}
                                    onToggle={() => onToggleChecked(full.id)}
                                    compact
                                    monoTag={`#${full.no}`}
                                    label={
                                      <SpoilerText
                                        safeText={full.name}
                                        spoilerText={full.spoilerName}
                                        spoilerSafe={spoilerSafe}
                                      />
                                    }
                                    badge={
                                      <span className="inline-flex flex-wrap items-center gap-1.5">
                                        {full.isMissable && (
                                          <span className="ff5-pill recovery-missable">
                                            Missable
                                          </span>
                                        )}
                                        {full.isBoss && (
                                          <span className="ff5-pill school-song">Boss</span>
                                        )}
                                        {full.blueMagic && (
                                          <span className="ff5-pill school-blue">
                                            Blue: {full.blueMagic}
                                          </span>
                                        )}
                                        {full.isRare && (
                                          <span className="ff5-pill recovery-cutoff">
                                            <Flame className="h-3 w-3" aria-hidden="true" />
                                            <span>
                                              Rare{full.rareRate ? ` · ${full.rareRate}` : ''}
                                            </span>
                                          </span>
                                        )}
                                      </span>
                                    }
                                    subtitle={
                                      <span className="mt-1 block space-y-1">
                                        <span className="flex flex-wrap gap-x-2.5 gap-y-0.5 font-mono text-[11px] font-semibold text-ink">
                                          <span>Lv.{full.level}</span>
                                          <span>HP {full.hp}</span>
                                          <span>ABP {full.abp}</span>
                                          <span>Gil {US_NUMBER.format(full.gil)}</span>
                                          <span>EXP {US_NUMBER.format(full.exp)}</span>
                                        </span>
                                        <span className="block space-y-0.5 text-ink-secondary">
                                          <span className="block">
                                            <strong className="text-orange-800 dark:text-orange-300">
                                              Weaknesses:
                                            </strong>{' '}
                                            {full.weaknesses}
                                          </span>
                                          <span className="block">
                                            <strong className="text-teal-800 dark:text-emerald-300">
                                              Elemental Resists:
                                            </strong>{' '}
                                            {full.elementalResistances}
                                          </span>
                                          <span className="block">
                                            <strong className="text-amber-800 dark:text-amber-300">
                                              Status Vulns:
                                            </strong>{' '}
                                            {full.statusVulnerabilities}
                                          </span>
                                        </span>
                                        {full.drops.length > 0 && (
                                          <span className="block text-ink-secondary">
                                            <strong className="text-ink">Drops / Steals:</strong>{' '}
                                            {full.drops
                                              .map(
                                                (d) =>
                                                  `${resolveSpoilerText(d.item, d.spoilerItem, spoilerSafe, false)} (${d.kind})`,
                                              )
                                              .join(', ')}
                                          </span>
                                        )}
                                        <span className="block text-ink-muted">{full.notes}</span>
                                      </span>
                                    }
                                  />
                                );
                              })
                            )}
                          </div>
                        )}
                      </details>
                    )}

                    {linkedSpells.length > 0 && (
                      <details className="ff5-details">
                        <summary>
                          <span className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-drake" aria-hidden="true" />
                            <span>
                              Spells, Blue Magic &amp; Songs (
                              {linkedSpells.filter((s) => Boolean(checked[s.id])).length}/
                              {linkedSpells.length})
                            </span>
                          </span>
                          <ChevronDown
                            className="ff5-details-chevron h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="space-y-2 p-3">
                          {linkedSpells.map((spell) => (
                            <CheckBoxRow
                              key={spell.id}
                              id={`inline-spell-${step.id}-${spell.id}`}
                              checked={Boolean(checked[spell.id])}
                              onToggle={() => onToggleChecked(spell.id)}
                              compact
                              monoTag={`${spell.mp} MP`}
                              label={
                                <SpoilerText
                                  safeText={spell.name}
                                  spoilerText={spell.spoilerName}
                                  spoilerSafe={spoilerSafe}
                                />
                              }
                              badge={<RecoveryBadge status={spell.recovery} compact />}
                              subtitle={`${spell.source} — ${spell.effect}`}
                            />
                          ))}
                        </div>
                      </details>
                    )}

                    {linkedJobs.length > 0 && (
                      <details className="ff5-details">
                        <summary>
                          <span className="flex items-center gap-2">
                            <Swords className="h-4 w-4 text-drake" aria-hidden="true" />
                            <span>
                              Crystal Jobs Unlocked ({linkedJobs.length} Jobs ·{' '}
                              {linkedJobs.filter((j) => Boolean(checked[j.checkId])).length}{' '}
                              Mastered)
                            </span>
                          </span>
                          <ChevronDown
                            className="ff5-details-chevron h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="space-y-2 p-3">
                          <p className="text-[11px] leading-relaxed text-ink-muted">
                            Story milestone reference — track full single-character ABP mastery
                            (12,813 ABP) in the <strong className="text-ink">22 Jobs</strong> tab.
                          </p>
                          {linkedJobs.map((job) => {
                            const isMastered = Boolean(checked[job.checkId]);
                            return (
                              <div
                                key={job.id}
                                className="ff5-panel flex flex-wrap items-start justify-between gap-2.5 px-3 py-2.5 text-xs"
                              >
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="rounded bg-teal-950/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink-secondary dark:bg-emerald-300/15 dark:text-emerald-200">
                                      {job.totalAbp === 0
                                        ? 'Auto-Master'
                                        : `${US_NUMBER.format(job.totalAbp)} ABP`}
                                    </span>
                                    <strong className="text-sm font-semibold text-ink">
                                      {job.name}
                                    </strong>
                                    {isMastered && (
                                      <span className="ff5-pill recovery-revisitable">
                                        Mastered
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-ink-secondary">{job.role}</p>
                                  <p className="text-ink-muted">
                                    Inherits: {job.freelancerInheritance}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onNavigate('jobs', job.id)}
                                  className="ff5-btn shrink-0 px-2.5 py-1 text-xs"
                                >
                                  <span>Inspect ABP Table</span>
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </details>
                    )}

                    {linkedAchievements.length > 0 && (
                      <details className="ff5-details md:col-span-2">
                        <summary>
                          <span className="flex items-center gap-2">
                            <Trophy className="h-4 w-4 text-drake" aria-hidden="true" />
                            <span>
                              Linked Trophies / Achievements (
                              {
                                linkedAchievements.filter((a) => Boolean(checked[a.checkId]))
                                  .length
                              }
                              /{linkedAchievements.length})
                            </span>
                          </span>
                          <ChevronDown
                            className="ff5-details-chevron h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="grid gap-2 p-3 sm:grid-cols-2">
                          {linkedAchievements.map((ach) => (
                            <CheckBoxRow
                              key={ach.id}
                              id={`inline-ach-${step.id}-${ach.id}`}
                              checked={Boolean(checked[ach.checkId])}
                              onToggle={() => onToggleChecked(ach.checkId)}
                              compact
                              monoTag={ach.psGrade}
                              label={
                                <SpoilerText
                                  safeText={ach.name}
                                  spoilerText={ach.spoilerName}
                                  spoilerSafe={spoilerSafe}
                                />
                              }
                              subtitle={ach.howToUnlock}
                            />
                          ))}
                        </div>
                      </details>
                    )}
                  </div>

                  {/* Edition Delta Note */}
                  {step.editionNote && (
                    <div
                      className={`rounded-md p-3 text-xs ${
                        platform === 'gba-advance'
                          ? 'recovery-gba border-2'
                          : 'ff5-panel-muted'
                      }`}
                    >
                      <strong className="text-ink">GBA Advance / Version Note:</strong>{' '}
                      <span className="text-ink-secondary">{step.editionNote}</span>
                    </div>
                  )}

                  {/* Focus Mode Primary Complete & Advance Bar */}
                  {focusMode && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t ff5-divider pt-3">
                      <button
                        type="button"
                        disabled={focusedIndex <= 0}
                        onClick={() => {
                          const prev = orderedSteps[focusedIndex - 1];
                          if (prev) onChangeFocusedStepId(prev.id);
                        }}
                        className="ff5-btn text-xs"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Previous Stop</span>
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        {focusedIndex < orderedSteps.length - 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = orderedSteps[focusedIndex + 1];
                              if (next) {
                                onChangeFocusedStepId(next.id);
                                window.scrollTo({ top: 0, behavior: getScrollBehavior() });
                              }
                            }}
                            className="ff5-btn text-xs"
                          >
                            <span>Preview Next</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCompleteAndAdvance(step)}
                          className="ff5-btn ff5-btn-primary text-xs"
                        >
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {focusedIndex < orderedSteps.length - 1
                              ? 'Complete Step & Advance'
                              : 'Complete Final Stop'}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
