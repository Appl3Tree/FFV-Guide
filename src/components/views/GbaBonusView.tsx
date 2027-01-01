import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  Compass,
  Flame,
  Info,
  Layers,
  RotateCcw,
  Shield,
  Sparkles,
  Swords,
  Trophy,
} from 'lucide-react';
import {
  ALL_GBA_BONUS_CHECK_IDS,
  CLOISTER_OVERVIEW,
  CLOISTER_WAVES,
  COMBINE_RECIPE_FAMILIES,
  CONDEMN_SPELLS,
  DARK_ARTS_SPELLS,
  FINISHER_CRYSTAL_ELEMENTS,
  FINISHER_ODDS_TABLE,
  GBA_BONUS_JOB_GUIDES,
  GBA_BONUS_MILESTONES,
  GBA_EDITION_COMPARISON,
  PREDICT_MP_DIGIT_TABLE,
  PREDICT_SAFE_LOOP_TIP,
  SEALED_TEMPLE_BOSSES,
  SEALED_TEMPLE_EXCLUSIVE_GEAR,
  SEALED_TEMPLE_REGIONS,
  SEALED_TEMPLE_UNLOCK,
} from '../../data/gbaBonus';
import type { GbaBonusSubTab, SealedTempleGearCategory } from '../../data/gbaBonus';
import {
  clearGbaBonusChecked,
  getGbaBonusStorageKey,
  loadGbaBonusChecked,
  readGbaBonusStorageState,
  saveGbaBonusChecked,
} from '../../lib/gbaBonusStorage';
import { getScrollBehavior } from '../../lib/scroll';
import { resolveSpoilerText } from '../../lib/spoiler';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { SpoilerText } from '../ui/SpoilerText';

interface GbaBonusViewProps {
  spoilerSafe: boolean;
  sessionUid?: string | null;
  highlightId?: string | null;
  highlightNonce?: number;
}

const SUB_TAB_ORDER: readonly GbaBonusSubTab[] = [
  'sealed-temple',
  'superbosses',
  'bonus-jobs',
  'cloister',
];

const GEAR_CATEGORIES: readonly { id: 'all' | SealedTempleGearCategory; label: string }[] = [
  { id: 'all', label: 'All Gear' },
  { id: 'weapon', label: 'Weapons' },
  { id: 'shield', label: 'Shields' },
  { id: 'armor', label: 'Armor' },
  { id: 'helm', label: 'Helms' },
  { id: 'accessory', label: 'Accessories' },
  { id: 'trophy', label: 'Trophies' },
];

const TALL_SECTION_IDS = new Set<string>([
  'sealed-temple',
  'sealed-temple-unlock',
  'superbosses',
  'bonus-jobs',
  'cloister',
  'cloister-overview',
  'cloister-waves',
  'gba-combine-recipes',
  'gba-predict-table',
  'gba-dark-arts',
  'boss-gil-turtle',
  'boss-grand-aevis',
  'boss-archeodemon',
  'boss-guardian',
  'boss-machine-mk2',
  'boss-dragon-neo',
  'boss-void-sovereign',
  'job-gladiator',
  'job-cannoneer',
  'job-oracle',
  'job-necromancer',
]);

function formatAffinityList(list: readonly string[]): string {
  return list.length > 0 ? list.join(', ') : 'None';
}

function resolveSubTabForAnchor(anchorId: string): GbaBonusSubTab | null {
  if (
    anchorId === 'gear-medal-of-smiting' ||
    anchorId === 'cloister' ||
    anchorId.startsWith('cloister-') ||
    anchorId === 'gb-check-cloister-30'
  ) {
    return 'cloister';
  }
  if (
    anchorId === 'sealed-temple' ||
    anchorId === 'sealed-temple-unlock' ||
    anchorId.startsWith('region-') ||
    anchorId.startsWith('gear-') ||
    anchorId === 'gb-check-temple-unlock'
  ) {
    return 'sealed-temple';
  }
  if (
    anchorId === 'superbosses' ||
    anchorId.startsWith('boss-') ||
    anchorId === 'gb-check-grand-aevis' ||
    anchorId === 'gb-check-archeodemon' ||
    anchorId === 'gb-check-guardian' ||
    anchorId === 'gb-check-machine-mk2' ||
    anchorId === 'gb-check-dragon-neo' ||
    anchorId === 'gb-check-void-sovereign'
  ) {
    return 'superbosses';
  }
  if (
    anchorId === 'bonus-jobs' ||
    anchorId.startsWith('job-') ||
    anchorId.startsWith('gba-') ||
    anchorId === 'gb-check-three-shards' ||
    anchorId === 'gb-check-dark-arts'
  ) {
    return 'bonus-jobs';
  }
  return null;
}

export function GbaBonusView({
  spoilerSafe,
  sessionUid = null,
  highlightId,
  highlightNonce = 0,
}: GbaBonusViewProps) {
  const [subTab, setSubTab] = useState<GbaBonusSubTab>(
    () => (highlightId ? resolveSubTabForAnchor(highlightId) : null) ?? 'sealed-temple',
  );
  const [gearCategory, setGearCategory] = useState<'all' | SealedTempleGearCategory>('all');
  const [combineQuery, setCombineQuery] = useState('');
  const [cloisterWaveFilter, setCloisterWaveFilter] = useState<'all' | number>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const [bonusChecked, setBonusChecked] = useState<Record<string, boolean>>(() =>
    loadGbaBonusChecked(sessionUid),
  );
  const bonusCheckedRef = useRef<Record<string, boolean>>(bonusChecked);

  // Sync bonus checklist across account switches & sibling tabs
  useEffect(() => {
    const loaded = loadGbaBonusChecked(sessionUid);
    bonusCheckedRef.current = loaded;
    setBonusChecked(loaded);
    setConfirmReset(false);
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') {
      return;
    }
    const activeKey = getGbaBonusStorageKey(sessionUid);
    const onStorage = (event: StorageEvent) => {
      if (event.key === activeKey || event.key === null) {
        const synced = loadGbaBonusChecked(sessionUid);
        bonusCheckedRef.current = synced;
        setBonusChecked(synced);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [sessionUid]);

  const subTabRefs = useRef<Record<GbaBonusSubTab, HTMLButtonElement | null>>({
    'sealed-temple': null,
    superbosses: null,
    'bonus-jobs': null,
    cloister: null,
  });

  const handleSubTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, current: GbaBonusSubTab) => {
    const idx = SUB_TAB_ORDER.indexOf(current);
    if (idx < 0) return;
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % SUB_TAB_ORDER.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + SUB_TAB_ORDER.length) % SUB_TAB_ORDER.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = SUB_TAB_ORDER.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      const nextTab = SUB_TAB_ORDER[nextIdx];
      setSubTab(nextTab);
      subTabRefs.current[nextTab]?.focus();
    }
  };

  useEffect(() => {
    if (!highlightId) return;
    const targetSubTab = resolveSubTabForAnchor(highlightId);
    if (targetSubTab) {
      setSubTab(targetSubTab);
    }
    if (highlightId.startsWith('gear-')) {
      setGearCategory('all');
    }
    if (highlightId === 'gba-combine-recipes') {
      setCombineQuery('');
    }
    if (highlightId.startsWith('cloister-')) {
      setCloisterWaveFilter('all');
    }
    const timerId = window.setTimeout(() => {
      const el = document.getElementById(highlightId);
      if (el) {
        el.scrollIntoView({
          behavior: getScrollBehavior(),
          block: TALL_SECTION_IDS.has(highlightId) ? 'start' : 'center',
        });
      }
    }, 60);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce]);

  const toggleBonusMilestone = (id: string) => {
    setConfirmReset(false);
    const snapshot = readGbaBonusStorageState(sessionUid);
    const base = snapshot.readable ? snapshot.checked : bonusCheckedRef.current;
    const next: Record<string, boolean> = { ...base };
    if (next[id]) {
      delete next[id];
    } else {
      next[id] = true;
    }
    const saved = saveGbaBonusChecked(next, sessionUid);
    bonusCheckedRef.current = saved;
    setBonusChecked(saved);
  };

  const handleResetBonusTracker = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    clearGbaBonusChecked(sessionUid);
    bonusCheckedRef.current = {};
    setBonusChecked({});
    setConfirmReset(false);
  };

  const completedCount = useMemo(
    () => ALL_GBA_BONUS_CHECK_IDS.filter((id) => Boolean(bonusChecked[id])).length,
    [bonusChecked],
  );

  const milestonesByTab = useMemo(() => {
    const grouped: Record<GbaBonusSubTab, typeof GBA_BONUS_MILESTONES[number][]> = {
      'sealed-temple': [],
      superbosses: [],
      'bonus-jobs': [],
      cloister: [],
    };
    for (const m of GBA_BONUS_MILESTONES) {
      grouped[m.subTab].push(m);
    }
    return grouped;
  }, []);

  const filteredGear = useMemo(() => {
    if (gearCategory === 'all') return SEALED_TEMPLE_EXCLUSIVE_GEAR;
    return SEALED_TEMPLE_EXCLUSIVE_GEAR.filter((g) => g.category === gearCategory);
  }, [gearCategory]);

  const filteredCombine = useMemo(() => {
    const q = combineQuery.trim().toLowerCase();
    if (!q) return COMBINE_RECIPE_FAMILIES;
    return COMBINE_RECIPE_FAMILIES.filter((r) =>
      `${r.catalyst} ${r.shotName} ${r.burstName} ${r.cannonName} ${r.effect}`
        .toLowerCase()
        .includes(q),
    );
  }, [combineQuery]);

  const filteredWaves = useMemo(() => {
    if (cloisterWaveFilter === 'all') return CLOISTER_WAVES;
    return CLOISTER_WAVES.filter((w) => w.wave === cloisterWaveFilter);
  }, [cloisterWaveFilter]);

  const renderMilestoneChecklist = (tabId: GbaBonusSubTab, heading: string) => {
    const items = milestonesByTab[tabId];
    return (
      <section className="ff5-window overflow-hidden" aria-label={heading}>
        <div className="ff5-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
          <h2 className="font-display text-sm font-bold text-white sm:text-base">{heading}</h2>
          <span className="font-mono text-xs text-emerald-100">
            {items.filter((m) => Boolean(bonusChecked[m.id])).length}/{items.length} local checks
          </span>
        </div>
        <div className="space-y-2 p-3 sm:p-4">
          {items.map((m) => {
            const isChecked = Boolean(bonusChecked[m.id]);
            return (
              <div key={m.id} id={m.id} className="scroll-mt-24">
                <CheckBoxRow
                  id={`cb-${m.id}`}
                  checked={isChecked}
                  onToggle={() => toggleBonusMilestone(m.id)}
                  compact
                  className={highlightId === m.id ? 'ff5-target-highlight' : ''}
                  label={
                    <SpoilerText
                      safeText={m.title}
                      spoilerText={m.spoilerTitle}
                      spoilerSafe={spoilerSafe}
                    />
                  }
                  subtitle={
                    <SpoilerText
                      safeText={m.detail}
                      spoilerText={m.spoilerDetail}
                      spoilerSafe={spoilerSafe}
                    />
                  }
                />
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-6">
      {/* Edition Isolation Banner & Header */}
      <section className="ff5-window overflow-hidden">
        <div className="ff5-window-header flex flex-col gap-4 px-4 py-4 sm:px-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ff5-pill recovery-gba">GBA Advance Only</span>
              <span className="rounded border border-emerald-300/40 bg-teal-950/60 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-100">
                NOT in Pixel Remaster · Optional Reference
              </span>
            </div>
            <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
              GBA Advance Bonus Postgame Guide
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-emerald-100 sm:text-sm">
              Complete bonus guide for <strong>Final Fantasy V Advance (GBA)</strong> and the
              discontinued 2013/2015 Mobile &amp; Old Steam port: the <strong>Sealed Temple</strong>{' '}
              (10 wings + Hall of Tranquility), 7 bonus bosses &amp; superbosses, all{' '}
              <strong>4 extra jobs</strong> (Gladiator, Cannoneer, Oracle, Necromancer), and the
              30-boss <strong>Cloister of the Dead</strong>. Playing Pixel Remaster? You can skip
              this page completely.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-1 lg:items-end lg:text-right">
            <span className="font-mono text-xs font-bold text-amber-200">
              Local Bonus Tracker: {completedCount} / {ALL_GBA_BONUS_CHECK_IDS.length} Milestones
            </span>
            <span className="text-[11px] text-emerald-200">
              Saved on this device only · Separate from your 599 Pixel Remaster save
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleResetBonusTracker}
                className="ff5-rail-btn mt-1 text-[11px]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{confirmReset ? 'Click again to clear' : 'Reset Bonus Tracker'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {/* Plain-English Pixel Remaster Safety Callout */}
          <div className="ff5-panel flex items-start gap-2.5 p-3.5 text-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-drake" aria-hidden="true" />
            <p className="leading-relaxed text-ink-secondary">
              <strong className="text-ink">Zero impact on Pixel Remaster 100%:</strong> Pixel
              Remaster stays faithful to the 1992 Super Famicom release (22 jobs, 302 Bestiary
              entries) and does <strong>not</strong> include the Sealed Temple, the 4 extra jobs, or
              the Cloister of the Dead. Checking boxes here never touches your 599 Pixel Remaster
              checklist or cloud save.
            </p>
          </div>

          {/* 4-Row Edition Table */}
          <div className="overflow-x-auto rounded-lg border ff5-divider">
            <table className="w-full min-w-[660px] border-collapse text-left text-xs">
              <thead>
                <tr className="ff5-panel-muted border-b ff5-divider text-[11px] font-semibold text-ink">
                  <th className="px-3 py-2.5">Edition</th>
                  <th className="px-3 py-2.5">Jobs</th>
                  <th className="px-3 py-2.5">4 Bonus Jobs</th>
                  <th className="px-3 py-2.5">Sealed Temple</th>
                  <th className="px-3 py-2.5">Cloister (30 Bosses)</th>
                  <th className="px-3 py-2.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y ff5-divider">
                {GBA_EDITION_COMPARISON.map((row) => (
                  <tr key={row.id} className="align-top">
                    <td className="px-3 py-2.5">
                      <div className="font-semibold text-ink">{row.edition}</div>
                      <div className="font-mono text-[10px] text-ink-muted">
                        {row.releaseWindow}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 font-mono font-bold text-drake">{row.jobCount}</td>
                    <td className="px-3 py-2.5 font-mono text-[11px]">
                      <span
                        className={
                          row.hasBonusJobs
                            ? 'font-semibold text-emerald-700 dark:text-emerald-300'
                            : 'text-ink-muted'
                        }
                      >
                        {row.hasBonusJobs ? 'Included' : 'Not Included'}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px]">
                      <span
                        className={
                          row.hasSealedTemple
                            ? 'font-semibold text-emerald-700 dark:text-emerald-300'
                            : 'text-ink-muted'
                        }
                      >
                        {row.hasSealedTemple ? 'Included' : 'Not Included'}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px]">
                      <span
                        className={
                          row.hasCloister
                            ? 'font-semibold text-emerald-700 dark:text-emerald-300'
                            : 'text-ink-muted'
                        }
                      >
                        {row.hasCloister ? 'Included' : 'Not Included'}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 leading-relaxed text-ink-secondary">
                      <SpoilerText
                        safeText={row.summary}
                        spoilerText={row.spoilerSummary}
                        spoilerSafe={spoilerSafe}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 4 Calm WAI-ARIA Sub-Tabs */}
          <div
            className="flex flex-wrap items-center gap-2 border-t ff5-divider pt-3"
            role="tablist"
            aria-label="GBA Advance bonus postgame guide sections"
          >
            <button
              ref={(el) => {
                subTabRefs.current['sealed-temple'] = el;
              }}
              id="ff5-gb-tab-sealed-temple"
              type="button"
              role="tab"
              aria-selected={subTab === 'sealed-temple'}
              aria-controls="sealed-temple"
              tabIndex={subTab === 'sealed-temple' ? 0 : -1}
              onClick={() => setSubTab('sealed-temple')}
              onKeyDown={(e) => handleSubTabKeyDown(e, 'sealed-temple')}
              className={`ff5-btn px-3 py-1.5 text-xs ${
                subTab === 'sealed-temple' ? 'ff5-btn-viridian' : ''
              }`}
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sealed Temple (10 Wings &amp; Gear)</span>
            </button>

            <button
              ref={(el) => {
                subTabRefs.current.superbosses = el;
              }}
              id="ff5-gb-tab-superbosses"
              type="button"
              role="tab"
              aria-selected={subTab === 'superbosses'}
              aria-controls="superbosses"
              tabIndex={subTab === 'superbosses' ? 0 : -1}
              onClick={() => setSubTab('superbosses')}
              onKeyDown={(e) => handleSubTabKeyDown(e, 'superbosses')}
              className={`ff5-btn px-3 py-1.5 text-xs ${
                subTab === 'superbosses' ? 'ff5-btn-viridian' : ''
              }`}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>7 Temple Bosses &amp; Superbosses</span>
            </button>

            <button
              ref={(el) => {
                subTabRefs.current['bonus-jobs'] = el;
              }}
              id="ff5-gb-tab-bonus-jobs"
              type="button"
              role="tab"
              aria-selected={subTab === 'bonus-jobs'}
              aria-controls="bonus-jobs"
              tabIndex={subTab === 'bonus-jobs' ? 0 : -1}
              onClick={() => setSubTab('bonus-jobs')}
              onKeyDown={(e) => handleSubTabKeyDown(e, 'bonus-jobs')}
              className={`ff5-btn px-3 py-1.5 text-xs ${
                subTab === 'bonus-jobs' ? 'ff5-btn-viridian' : ''
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>4 Bonus Jobs (Combine, Predict &amp; Dark Arts)</span>
            </button>

            <button
              ref={(el) => {
                subTabRefs.current.cloister = el;
              }}
              id="ff5-gb-tab-cloister"
              type="button"
              role="tab"
              aria-selected={subTab === 'cloister'}
              aria-controls="cloister"
              tabIndex={subTab === 'cloister' ? 0 : -1}
              onClick={() => setSubTab('cloister')}
              onKeyDown={(e) => handleSubTabKeyDown(e, 'cloister')}
              className={`ff5-btn px-3 py-1.5 text-xs ${
                subTab === 'cloister' ? 'ff5-btn-viridian' : ''
              }`}
            >
              <Swords className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cloister of the Dead (30 Bosses)</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SUB-TAB 1: SEALED TEMPLE UNLOCK, 10 WINGS + HALL OF TRANQUILITY & GEAR */}
      {/* ===================================================================== */}
      {subTab === 'sealed-temple' && (
        <div
          id="sealed-temple"
          role="tabpanel"
          aria-labelledby="ff5-gb-tab-sealed-temple"
          className="space-y-6 scroll-mt-24"
        >
          {renderMilestoneChecklist('sealed-temple', 'Sealed Temple Unlock Milestone (Local Only)')}

          {/* 3-Stage Unlock Guide */}
          <section
            id="sealed-temple-unlock"
            className={`ff5-window overflow-hidden scroll-mt-24 ${
              highlightId === 'sealed-temple-unlock' ? 'ff5-target-highlight' : ''
            }`}
            aria-label="How to unlock the Sealed Temple"
          >
            <div className="ff5-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-amber-200" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  How to Unlock the Sealed Temple (3 Stages)
                </h2>
              </div>
              <span className="font-mono text-xs text-emerald-100">
                Underwater South of Phantom Village
              </span>
            </div>

            <div className="space-y-4 p-4 text-xs sm:p-5">
              <p className="leading-relaxed text-ink-secondary">
                <SpoilerText
                  safeText={SEALED_TEMPLE_UNLOCK.overview}
                  spoilerText={SEALED_TEMPLE_UNLOCK.spoilerOverview}
                  spoilerSafe={spoilerSafe}
                />
              </p>

              <div className="grid gap-3 lg:grid-cols-3">
                {SEALED_TEMPLE_UNLOCK.stages.map((stage) => {
                  const reqs =
                    !spoilerSafe && stage.spoilerRequirements
                      ? stage.spoilerRequirements
                      : stage.requirements;
                  const steps =
                    !spoilerSafe && stage.spoilerSteps ? stage.spoilerSteps : stage.steps;
                  return (
                    <article key={stage.id} className="ff5-panel flex flex-col gap-2 p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="ff5-pill world-3">Stage {stage.stageNumber}</span>
                        <span className="font-mono text-[11px] text-ink-muted">{stage.when}</span>
                      </div>
                      <h3 className="font-display text-sm font-bold text-ink">
                        <SpoilerText
                          safeText={stage.title}
                          spoilerText={stage.spoilerTitle}
                          spoilerSafe={spoilerSafe}
                        />
                      </h3>
                      <div>
                        <p className="font-semibold text-ink">Requirements:</p>
                        <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-ink-secondary">
                          {reqs.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-ink">Steps:</p>
                        <ol className="mt-0.5 list-decimal space-y-0.5 pl-4 text-ink-secondary">
                          {steps.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ol>
                      </div>
                      <p className="mt-auto pt-1 font-semibold text-drake">
                        Reward:{' '}
                        <SpoilerText
                          safeText={stage.reward}
                          spoilerText={stage.spoilerReward}
                          spoilerSafe={spoilerSafe}
                        />
                      </p>
                      {stage.tip && (
                        <p className="text-[11px] italic text-ink-muted">{stage.tip}</p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* All 10 Dungeon Wings + Hall of Tranquility */}
          <section className="ff5-window overflow-hidden" aria-label="Sealed Temple room-by-room guide">
            <div className="ff5-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-amber-200" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  All 10 Sealed Temple Regions + Hall of Tranquility Safe Hub
                </h2>
              </div>
              <span className="font-mono text-xs text-emerald-100">
                Verified GBA Advance map layout
              </span>
            </div>

            <div className="divide-y ff5-divider p-4 sm:p-5">
              {SEALED_TEMPLE_REGIONS.map((region) => {
                const subAreas =
                  !spoilerSafe && region.spoilerSubAreas ? region.spoilerSubAreas : region.subAreas;
                const steps =
                  !spoilerSafe && region.spoilerRouteSteps
                    ? region.spoilerRouteSteps
                    : region.routeSteps;
                return (
                  <article
                    key={region.id}
                    id={region.id}
                    className={`space-y-2 py-4 first:pt-0 last:pb-0 text-xs scroll-mt-24 ${
                      highlightId === region.id ? 'ff5-target-highlight rounded px-2' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="ff5-pill world-1">#{region.order}</span>
                        <h3 className="font-display text-sm font-bold text-ink">
                          <SpoilerText
                            safeText={region.name}
                            spoilerText={region.spoilerName}
                            spoilerSafe={spoilerSafe}
                          />
                        </h3>
                        <span className="ff5-pill recovery-cutoff">{region.phase}</span>
                      </div>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {subAreas.join(' · ')}
                      </span>
                    </div>

                    <p className="leading-relaxed text-ink-secondary">
                      <SpoilerText
                        safeText={region.summary}
                        spoilerText={region.spoilerSummary}
                        spoilerSafe={spoilerSafe}
                      />
                    </p>

                    <ol className="list-decimal space-y-1 pl-4 text-ink-secondary">
                      {steps.map((st, idx) => (
                        <li key={`${region.id}-step-${idx}`} className="leading-relaxed">
                          {st}
                        </li>
                      ))}
                    </ol>

                    {region.puzzleNote && (
                      <div className="ff5-panel-muted p-2.5 leading-relaxed text-ink-secondary">
                        <strong className="text-ink">Key Puzzle / Gimmick:</strong>{' '}
                        <SpoilerText
                          safeText={region.puzzleNote}
                          spoilerText={region.spoilerPuzzleNote}
                          spoilerSafe={spoilerSafe}
                        />
                      </div>
                    )}

                    {region.notableLoot.length > 0 && (
                      <p className="text-[11px] text-drake">
                        <strong>Notable Loot:</strong> {region.notableLoot.join(' · ')}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* Exclusive Gear Table */}
          <section className="ff5-window overflow-hidden" aria-label="Sealed Temple exclusive gear">
            <div className="ff5-window-header flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-amber-200" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  Advance-Exclusive Weapons, Armor &amp; Accessories (
                  {SEALED_TEMPLE_EXCLUSIVE_GEAR.length})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="ff5-gb-gear-cat" className="text-xs font-semibold text-emerald-100">
                  Filter:
                </label>
                <select
                  id="ff5-gb-gear-cat"
                  value={gearCategory}
                  onChange={(e) =>
                    setGearCategory(e.target.value as 'all' | SealedTempleGearCategory)
                  }
                  className="ff5-select py-1 text-xs"
                >
                  {GEAR_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto p-4 sm:p-5">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="ff5-panel-muted border-b ff5-divider text-[11px] font-semibold text-ink">
                    <th className="px-3 py-2">Item</th>
                    <th className="px-3 py-2">Stats</th>
                    <th className="px-3 py-2">Special Effect</th>
                    <th className="px-3 py-2">Where to Get It</th>
                  </tr>
                </thead>
                <tbody className="divide-y ff5-divider">
                  {filteredGear.map((item) => (
                    <tr
                      key={item.id}
                      id={item.id}
                      className={`align-top scroll-mt-24 ${
                        highlightId === item.id ? 'ff5-target-highlight' : ''
                      }`}
                    >
                      <td className="px-3 py-2.5">
                        <div className="font-semibold text-ink">{item.name}</div>
                        <div className="font-mono text-[10px] text-ink-muted">{item.itemType}</div>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px]">
                        <div className="font-bold text-drake">{item.primaryStat}</div>
                        <div className="text-ink-muted">{item.bonusStats}</div>
                      </td>
                      <td className="px-3 py-2.5 leading-relaxed text-ink-secondary">
                        <p>{item.specialEffect}</p>
                        {item.caveat && (
                          <p className="mt-1 text-[11px] italic text-ink-muted">{item.caveat}</p>
                        )}
                      </td>
                      <td className="px-3 py-2.5 leading-relaxed text-ink-secondary">
                        <SpoilerText
                          safeText={item.location}
                          spoilerText={item.spoilerLocation}
                          spoilerSafe={spoilerSafe}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-TAB 2: ALL 7 SEALED TEMPLE BOSSES & SUPERBOSSES                   */}
      {/* ===================================================================== */}
      {subTab === 'superbosses' && (
        <div
          id="superbosses"
          role="tabpanel"
          aria-labelledby="ff5-gb-tab-superbosses"
          className="space-y-6 scroll-mt-24"
        >
          {renderMilestoneChecklist('superbosses', 'Sealed Temple Boss Milestones (Local Only)')}

          <div className="space-y-5">
            {SEALED_TEMPLE_BOSSES.map((boss) => {
              const setups =
                !spoilerSafe && boss.spoilerWinningSetups
                  ? boss.spoilerWinningSetups
                  : boss.winningSetups;
              return (
                <section
                  key={boss.id}
                  id={boss.id}
                  className={`ff5-window overflow-hidden scroll-mt-24 ${
                    highlightId === boss.id ? 'ff5-target-highlight' : ''
                  }`}
                  aria-label={`${boss.name} boss guide`}
                >
                  <div className="ff5-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Flame className="h-4 w-4 text-amber-200" aria-hidden="true" />
                      <h2 className="font-display text-base font-bold text-white">
                        {boss.bestiaryNo.startsWith('#') ? boss.bestiaryNo : `#${boss.bestiaryNo}`}{' '}
                        <SpoilerText
                          safeText={boss.name}
                          spoilerText={boss.spoilerName}
                          spoilerSafe={spoilerSafe}
                        />
                      </h2>
                      {boss.optional && (
                        <span className="ff5-pill recovery-gba">Optional Superboss</span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-amber-200">
                      Lv. {boss.level} · {boss.hp} HP
                    </span>
                  </div>

                  <div className="space-y-3.5 p-4 text-xs sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-ink-secondary">
                        <strong className="text-ink">Location:</strong>{' '}
                        <SpoilerText
                          safeText={boss.location}
                          spoilerText={boss.spoilerLocation}
                          spoilerSafe={spoilerSafe}
                        />
                      </p>
                      <p className="font-mono text-[11px] text-drake">
                        Drop: {boss.drop} · Steal: {boss.steal}
                      </p>
                    </div>

                    <div className="ff5-panel-muted space-y-1 p-3 font-mono text-[11px]">
                      <div className="text-ink">
                        Weak: {formatAffinityList(boss.weaknesses)} · Absorb:{' '}
                        {formatAffinityList(boss.absorbs)} · Types:{' '}
                        {formatAffinityList(boss.enemyTypes)}
                      </div>
                      <div className="text-ink-muted">
                        MP {boss.mp} · SPD {boss.speed} · DEF {boss.defense} · M.DEF{' '}
                        {boss.magicDefense} · EVA {boss.evasion} · M.EVA {boss.magicEvasion}
                      </div>
                      <div className="text-ink-muted">
                        Immunities: {formatAffinityList(boss.immunities)}
                      </div>
                    </div>

                    {boss.addsSummary && (
                      <p className="ff5-panel p-3 leading-relaxed text-ink-secondary">
                        <strong className="text-ink">Accompanying Parts / Adds:</strong>{' '}
                        {boss.addsSummary}
                      </p>
                    )}

                    <div className="grid gap-3 lg:grid-cols-2">
                      <div className="ff5-panel space-y-1.5 p-3.5">
                        <h3 className="font-display text-sm font-bold text-ink">
                          Phases, Mechanics &amp; Counters
                        </h3>
                        <ul className="list-disc space-y-1 pl-4 text-ink-secondary">
                          {boss.phasesAndCounters.map((p, idx) => (
                            <li key={`${boss.id}-ph-${idx}`} className="leading-relaxed">
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="ff5-panel space-y-1.5 p-3.5">
                        <h3 className="font-display text-sm font-bold text-ink">
                          Proven Winning Setups
                        </h3>
                        <ul className="list-disc space-y-1 pl-4 text-ink-secondary">
                          {setups.map((s, idx) => (
                            <li key={`${boss.id}-win-${idx}`} className="leading-relaxed">
                              {s}
                            </li>
                          ))}
                        </ul>
                        {boss.rewardNote && (
                          <p className="pt-1 font-semibold text-drake">
                            Unlock / Reward:{' '}
                            <SpoilerText
                              safeText={boss.rewardNote}
                              spoilerText={boss.spoilerRewardNote}
                              spoilerSafe={spoilerSafe}
                            />
                          </p>
                        )}
                      </div>
                    </div>

                    {boss.statNote && (
                      <p className="text-[11px] italic text-ink-muted">{boss.statNote}</p>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-TAB 3: 4 BONUS JOBS, COMBINE (48), PREDICT (0-9) & 10 DARK ARTS   */}
      {/* ===================================================================== */}
      {subTab === 'bonus-jobs' && (
        <div
          id="bonus-jobs"
          role="tabpanel"
          aria-labelledby="ff5-gb-tab-bonus-jobs"
          className="space-y-6 scroll-mt-24"
        >
          {renderMilestoneChecklist('bonus-jobs', 'Bonus Job Milestones (Local Only)')}

          {/* 4 Full Job Cards */}
          <div className="space-y-5">
            {GBA_BONUS_JOB_GUIDES.map((job) => (
              <section
                key={job.id}
                id={job.id}
                className={`ff5-window overflow-hidden scroll-mt-24 ${
                  highlightId === job.id ? 'ff5-target-highlight' : ''
                }`}
                aria-label={`${job.name} bonus job guide`}
              >
                <div className="ff5-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" />
                    <h2 className="font-display text-base font-bold text-white">
                      {job.name} ({job.totalAbp} ABP to Master)
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-amber-200">
                    Command: {job.defaultCommand}
                  </span>
                </div>

                <div className="space-y-3.5 p-4 text-xs sm:p-5">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="ff5-panel space-y-1 p-3">
                      <p className="leading-relaxed text-ink-secondary">
                        <strong className="text-ink">Unlock:</strong>{' '}
                        <SpoilerText
                          safeText={job.unlockSummary}
                          spoilerText={job.spoilerUnlockSummary}
                          spoilerSafe={spoilerSafe}
                        />
                      </p>
                      <p className="leading-relaxed text-ink-secondary">
                        <strong className="text-ink">Stat Modifiers:</strong> {job.statMods}
                      </p>
                      {job.statConflictNote && (
                        <p className="text-[11px] italic text-ink-muted">{job.statConflictNote}</p>
                      )}
                    </div>
                    <div className="ff5-panel space-y-1 p-3">
                      <p className="leading-relaxed text-ink-secondary">
                        <strong className="text-ink">Inheritance &amp; Innates:</strong>{' '}
                        {job.innateAndInheritance}
                      </p>
                      <p className="leading-relaxed text-ink-secondary">
                        <strong className="text-ink">Equipment:</strong> {job.equipment}
                      </p>
                    </div>
                  </div>

                  {/* ABP Level Table */}
                  <div className="overflow-x-auto rounded-lg border ff5-divider">
                    <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="ff5-panel-muted border-b ff5-divider text-[11px] font-semibold text-ink">
                          <th className="px-3 py-2">Lv.</th>
                          <th className="px-3 py-2">Ability</th>
                          <th className="px-3 py-2">Type</th>
                          <th className="px-3 py-2">ABP (Total)</th>
                          <th className="px-3 py-2">Effect</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y ff5-divider">
                        {job.levels.map((lv) => (
                          <tr key={`${job.id}-lv-${lv.level}`} className="align-top">
                            <td className="px-3 py-2 font-mono font-bold text-drake">{lv.level}</td>
                            <td className="px-3 py-2 font-semibold text-ink">{lv.ability}</td>
                            <td className="px-3 py-2 font-mono text-[11px] text-ink-muted">
                              {lv.kind}
                            </td>
                            <td className="px-3 py-2 font-mono text-[11px] text-ink">
                              {lv.abp} ({lv.cumulativeAbp})
                            </td>
                            <td className="px-3 py-2 leading-relaxed text-ink-secondary">
                              {lv.effect}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="ff5-panel-muted space-y-1 p-3">
                    <p className="font-semibold text-ink">Best Job Combinations:</p>
                    <ul className="list-disc space-y-0.5 pl-4 text-ink-secondary">
                      {job.bestCombos.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                    {job.specialNote && (
                      <p className="pt-1 text-[11px] font-medium text-drake">
                        <SpoilerText
                          safeText={job.specialNote}
                          spoilerText={job.spoilerSpecialNote}
                          spoilerSafe={spoilerSafe}
                        />
                      </p>
                    )}
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* Gladiator !Finisher Odds & Crystal Elements */}
          <section className="ff5-window overflow-hidden" aria-label="Gladiator Finisher odds table">
            <div className="ff5-window-header px-4 py-3 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                Gladiator !Finisher Exact Odds &amp; Hero Crystal Elements
              </h2>
            </div>
            <div className="grid gap-4 p-4 md:grid-cols-2 sm:p-5 text-xs">
              <div className="overflow-x-auto rounded-lg border ff5-divider">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="ff5-panel-muted border-b ff5-divider text-[11px] font-semibold text-ink">
                      <th className="px-3 py-2">Job Level</th>
                      <th className="px-3 py-2">Miss</th>
                      <th className="px-3 py-2">Critical</th>
                      <th className="px-3 py-2">9,999 Elemental</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y ff5-divider font-mono text-[11px]">
                    {FINISHER_ODDS_TABLE.map((row) => (
                      <tr key={row.jobLevel}>
                        <td className="px-3 py-2 font-semibold text-ink">{row.jobLevel}</td>
                        <td className="px-3 py-2 text-ink-muted">{row.missChance}</td>
                        <td className="px-3 py-2 text-ink-secondary">{row.critChance}</td>
                        <td className="px-3 py-2 font-bold text-drake">
                          {row.elemental9999Chance}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="ff5-panel space-y-2 p-3.5">
                <h3 className="font-display text-sm font-bold text-ink">
                  9,999 Elemental Strike by Hero
                </h3>
                <ul className="space-y-1.5 text-ink-secondary">
                  {FINISHER_CRYSTAL_ELEMENTS.map((item) => (
                    <li key={item.hero} className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-ink">
                        <SpoilerText
                          safeText={item.hero}
                          spoilerText={item.spoilerHero}
                          spoilerSafe={spoilerSafe}
                        />
                      </span>
                      <span className="ff5-pill world-1">{item.element}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Cannoneer All 16 !Combine Families (48 Recipes) */}
          <section
            id="gba-combine-recipes"
            className={`ff5-window overflow-hidden scroll-mt-24 ${
              highlightId === 'gba-combine-recipes' ? 'ff5-target-highlight' : ''
            }`}
            aria-label="Cannoneer 48 Combine recipes"
          >
            <div className="ff5-window-header flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                Cannoneer !Combine — All 16 Families (48 AoE Recipes)
              </h2>
              <input
                type="search"
                value={combineQuery}
                onChange={(e) => setCombineQuery(e.target.value)}
                placeholder="Filter catalyst or effect (e.g. Needle, Dragon, Slow)..."
                aria-label="Filter Cannoneer Combine recipes"
                className="ff5-input max-w-xs py-1 text-xs"
              />
            </div>
            <div className="overflow-x-auto p-4 sm:p-5">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="ff5-panel-muted border-b ff5-divider text-[11px] font-semibold text-ink">
                    <th className="px-3 py-2">Catalyst Item</th>
                    <th className="px-3 py-2">Buckshot (Shot)</th>
                    <th className="px-3 py-2">Blastshot (Burst)</th>
                    <th className="px-3 py-2">Blitzshot (Cannon)</th>
                    <th className="px-3 py-2">AoE Effect</th>
                  </tr>
                </thead>
                <tbody className="divide-y ff5-divider">
                  {filteredCombine.map((fam) => (
                    <tr key={fam.id} className="align-top">
                      <td className="px-3 py-2 font-semibold text-ink">{fam.catalyst}</td>
                      <td className="px-3 py-2 font-mono text-[11px] text-ink-secondary">
                        {fam.shotName} ({fam.shotPower})
                      </td>
                      <td className="px-3 py-2 font-mono text-[11px] text-ink-secondary">
                        {fam.burstName} ({fam.burstPower})
                      </td>
                      <td className="px-3 py-2 font-mono text-[11px] font-semibold text-drake">
                        {fam.cannonName} ({fam.cannonPower})
                      </td>
                      <td className="px-3 py-2 leading-relaxed text-ink-secondary">{fam.effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredCombine.length === 0 && (
                <p className="pt-3 text-center text-xs text-ink-muted">
                  No Combine recipes match &ldquo;{combineQuery}&rdquo;.
                </p>
              )}
            </div>
          </section>

          {/* Oracle !Predict 0-9 Table & !Condemn 8 Spells */}
          <section
            id="gba-predict-table"
            className={`ff5-window overflow-hidden scroll-mt-24 ${
              highlightId === 'gba-predict-table' ? 'ff5-target-highlight' : ''
            }`}
            aria-label="Oracle Predict and Condemn reference"
          >
            <div className="ff5-window-header px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                Oracle !Predict (Last Digit of Current MP: 0–9) &amp; !Condemn (8 Spells)
              </h2>
            </div>
            <div className="space-y-4 p-4 text-xs sm:p-5">
              <div className="ff5-panel-muted p-3 leading-relaxed text-ink-secondary">
                <strong className="text-ink">Zero-Risk Safe Loop:</strong> {PREDICT_SAFE_LOOP_TIP}
              </div>

              <div className="overflow-x-auto rounded-lg border ff5-divider">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="ff5-panel-muted border-b ff5-divider text-[11px] font-semibold text-ink">
                      <th className="px-3 py-2">MP Ends In</th>
                      <th className="px-3 py-2">Spell</th>
                      <th className="px-3 py-2">Power</th>
                      <th className="px-3 py-2">Targets</th>
                      <th className="px-3 py-2">Effect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y ff5-divider">
                    {PREDICT_MP_DIGIT_TABLE.map((row) => (
                      <tr key={row.digit} className="align-top">
                        <td className="px-3 py-2 font-mono font-bold text-drake">{row.digit}</td>
                        <td className="px-3 py-2 font-semibold text-ink">
                          {row.spell}{' '}
                          {row.safe && (
                            <span className="ff5-pill recovery-revisitable ml-1">Safe</span>
                          )}
                        </td>
                        <td className="px-3 py-2 font-mono text-[11px] text-ink-secondary">
                          {row.power}
                        </td>
                        <td className="px-3 py-2 text-ink-secondary">{row.target}</td>
                        <td className="px-3 py-2 leading-relaxed text-ink-secondary">
                          {row.effect}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-sm font-bold text-ink">
                  !Condemn 8 Delayed 0-MP Spells (Fails on Heavy Targets)
                </h3>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {CONDEMN_SPELLS.map((sp) => (
                    <div key={sp.name} className="ff5-panel p-2.5 space-y-0.5">
                      <div className="font-semibold text-ink">{sp.name}</div>
                      <div className="font-mono text-[10px] text-drake">Like: {sp.mirrorSpell}</div>
                      <div className="text-[11px] text-ink-secondary">{sp.effect}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Necromancer All 10 Dark Arts */}
          <section
            id="gba-dark-arts"
            className={`ff5-window overflow-hidden scroll-mt-24 ${
              highlightId === 'gba-dark-arts' ? 'ff5-target-highlight' : ''
            }`}
            aria-label="All 10 Necromancer Dark Arts spells"
          >
            <div className="ff5-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                Necromancer — All 10 Dark Arts Spells
              </h2>
              <span className="font-mono text-xs text-emerald-100">
                Land the killing blow as a Necromancer to learn
              </span>
            </div>
            <div className="overflow-x-auto p-4 sm:p-5">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="ff5-panel-muted border-b ff5-divider text-[11px] font-semibold text-ink">
                    <th className="px-3 py-2">Tier</th>
                    <th className="px-3 py-2">Spell</th>
                    <th className="px-3 py-2">MP / Power</th>
                    <th className="px-3 py-2">Effect</th>
                    <th className="px-3 py-2">Enemies to Defeat as Necromancer</th>
                  </tr>
                </thead>
                <tbody className="divide-y ff5-divider">
                  {DARK_ARTS_SPELLS.map((art) => (
                    <tr key={art.id} className="align-top">
                      <td className="px-3 py-2.5 font-mono font-bold text-drake">Lv. {art.tier}</td>
                      <td className="px-3 py-2.5">
                        <div className="font-semibold text-ink">{art.name}</div>
                        <div className="font-mono text-[10px] text-ink-muted">
                          {art.target} · {art.element}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-ink">
                        {art.mp} MP · Pwr {art.power}
                      </td>
                      <td className="px-3 py-2.5 leading-relaxed text-ink-secondary">
                        <p>{art.effect}</p>
                        {art.note && (
                          <p className="mt-1 text-[11px] italic text-ink-muted">{art.note}</p>
                        )}
                      </td>
                      <td className="px-3 py-2.5 leading-relaxed text-ink-secondary">
                        <SpoilerText
                          safeText={art.learnFrom}
                          spoilerText={art.spoilerLearnFrom}
                          spoilerSafe={spoilerSafe}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-TAB 4: CLOISTER OF THE DEAD (6 WAVES / 30 BOSSES)                 */}
      {/* ===================================================================== */}
      {subTab === 'cloister' && (
        <div
          id="cloister"
          role="tabpanel"
          aria-labelledby="ff5-gb-tab-cloister"
          className="space-y-6 scroll-mt-24"
        >
          {renderMilestoneChecklist('cloister', 'Cloister of the Dead Milestone (Local Only)')}

          {/* Cloister Overview & Medal of Smiting */}
          <section
            id="cloister-overview"
            className={`ff5-window overflow-hidden scroll-mt-24 ${
              highlightId === 'cloister-overview' ? 'ff5-target-highlight' : ''
            }`}
            aria-label="Cloister of the Dead overview and rules"
          >
            <div className="ff5-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber-200" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  Cloister of the Dead — 30-Boss Gauntlet Rules
                </h2>
              </div>
              <span className="ff5-pill recovery-gba">6 Waves × 5 Bosses</span>
            </div>

            <div className="space-y-4 p-4 text-xs sm:p-5">
              <div className="grid gap-3 md:grid-cols-2">
                <div className="ff5-panel space-y-1.5 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">Unlock &amp; Structure</h3>
                  <p className="leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Unlock:</strong>{' '}
                    <SpoilerText
                      safeText={CLOISTER_OVERVIEW.unlockCondition}
                      spoilerText={CLOISTER_OVERVIEW.spoilerUnlockCondition}
                      spoilerSafe={spoilerSafe}
                    />
                  </p>
                  <p className="leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Entrance:</strong> {CLOISTER_OVERVIEW.entrance}
                  </p>
                  <p className="leading-relaxed text-ink-secondary">{CLOISTER_OVERVIEW.structure}</p>
                </div>

                <div
                  id="gear-medal-of-smiting"
                  className={`ff5-panel space-y-1.5 p-3.5 scroll-mt-24 ${
                    highlightId === 'gear-medal-of-smiting' ? 'ff5-target-highlight' : ''
                  }`}
                >
                  <h3 className="font-display text-sm font-bold text-ink">
                    Completion Trophy: {CLOISTER_OVERVIEW.rewardName}
                  </h3>
                  <p className="leading-relaxed text-ink-secondary">
                    {CLOISTER_OVERVIEW.rewardDescription}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    <SpoilerText
                      safeText={CLOISTER_OVERVIEW.notIncludedNote}
                      spoilerText={CLOISTER_OVERVIEW.spoilerNotIncludedNote}
                      spoilerSafe={spoilerSafe}
                    />
                  </p>
                </div>
              </div>

              <div className="ff5-panel-muted p-3.5 space-y-1">
                <h3 className="font-semibold text-ink">Gauntlet Rules</h3>
                <ul className="list-disc space-y-1 pl-4 text-ink-secondary">
                  {CLOISTER_OVERVIEW.rules.map((r) => (
                    <li key={r} className="leading-relaxed">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* All 6 Waves / 30 Bosses */}
          <section
            id="cloister-waves"
            className={`ff5-window overflow-hidden scroll-mt-24 ${
              highlightId === 'cloister-waves' ? 'ff5-target-highlight' : ''
            }`}
            aria-label="All 6 Cloister of the Dead waves"
          >
            <div className="ff5-window-header flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Swords className="h-4 w-4 text-amber-200" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  All 6 Waves (30 Upgraded Boss Battles)
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <label
                  htmlFor="ff5-gb-wave-filter"
                  className="text-xs font-semibold text-emerald-100"
                >
                  Wave:
                </label>
                <select
                  id="ff5-gb-wave-filter"
                  value={cloisterWaveFilter === 'all' ? 'all' : String(cloisterWaveFilter)}
                  onChange={(e) =>
                    setCloisterWaveFilter(
                      e.target.value === 'all' ? 'all' : Number(e.target.value),
                    )
                  }
                  className="ff5-select py-1 text-xs"
                >
                  <option value="all">All 6 Waves (30 Bosses)</option>
                  {CLOISTER_WAVES.map((w) => (
                    <option key={w.wave} value={String(w.wave)}>
                      Wave {w.wave}: {w.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-5 p-4 text-xs sm:p-5">
              {filteredWaves.map((wave) => (
                <article key={wave.wave} className="ff5-panel overflow-hidden">
                  <div className="ff5-panel-muted flex flex-wrap items-center justify-between gap-2 border-b ff5-divider px-3.5 py-2.5">
                    <h3 className="font-display text-sm font-bold text-ink">
                      Wave {wave.wave} — {wave.title}
                    </h3>
                    <span className="text-[11px] font-medium text-drake">{wave.prepTip}</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b ff5-divider text-[11px] font-semibold text-ink-muted">
                          <th className="px-3 py-2">#</th>
                          <th className="px-3 py-2">Boss</th>
                          <th className="px-3 py-2">Cloister HP</th>
                          <th className="px-3 py-2">Quick Tactics</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y ff5-divider">
                        {wave.bosses.map((boss) => (
                          <tr key={boss.order} className="align-top">
                            <td className="px-3 py-2 font-mono font-bold text-drake">
                              {boss.order}
                            </td>
                            <td className="px-3 py-2 font-semibold text-ink">
                              <SpoilerText
                                safeText={boss.name}
                                spoilerText={boss.spoilerName}
                                spoilerSafe={spoilerSafe}
                              />
                            </td>
                            <td className="px-3 py-2 font-mono text-[11px] text-ink">{boss.hp}</td>
                            <td className="px-3 py-2 leading-relaxed text-ink-secondary">
                              <p>{boss.tactics}</p>
                              {boss.note && (
                                <p className="mt-0.5 text-[11px] italic text-ink-muted">
                                  {resolveSpoilerText(boss.note, undefined, spoilerSafe, false)}
                                </p>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
