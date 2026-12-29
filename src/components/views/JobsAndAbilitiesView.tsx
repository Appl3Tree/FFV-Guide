import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  FlaskConical,
  Mountain,
  Music,
  Search,
  ShieldCheck,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  DANCER_DANCES,
  GAIA_TERRAINS,
  GBA_BONUS_JOBS,
  JOB_CLASSES,
  MIX_RECIPES,
  RANGER_ANIMALS,
  SPELLBLADE_NOTES,
  TOTAL_MASTER_ABP,
} from '../../data/jobsAndAbilities';
import { getScrollBehavior } from '../../lib/scroll';
import type { GuidePlatform, JobClassEntry, MixRecipeEntry } from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { CrystalJobMatrixSchematic } from '../ui/CrystalJobMatrixSchematic';
import { RecoveryBadge } from '../ui/RecoveryBadge';

const US_NUMBER = new Intl.NumberFormat('en-US');

interface JobsAndAbilitiesViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  platform: GuidePlatform;
  highlightId?: string | null;
  highlightNonce?: number;
  onToggleChecked: (id: string, value?: boolean) => void;
}

type RefTab = 'mix' | 'gaia' | 'animals-dances' | 'spellblade-inheritance' | 'gba-jobs';

const REF_TABS: readonly { id: RefTab; label: string }[] = [
  { id: 'mix', label: 'Chemist Mix' },
  { id: 'gaia', label: 'Geomancer Gaia' },
  { id: 'animals-dances', label: 'Animals & Dances' },
  { id: 'spellblade-inheritance', label: 'Spellblade & Inheritance' },
  { id: 'gba-jobs', label: '4 GBA Advance Jobs' },
];

const CRYSTAL_PILL_CLASS: Record<JobClassEntry['crystal'], string> = {
  Starter: 'crystal-starter',
  'Wind Crystal': 'crystal-wind',
  'Water Crystal': 'crystal-water',
  'Fire Crystal': 'crystal-fire',
  'Earth Crystal': 'crystal-earth',
  'Sunken Walse': 'crystal-mime',
};

const MIX_CATEGORY_STYLES: Record<MixRecipeEntry['category'], { label: string; className: string }> =
  {
    buff: { label: 'Buff', className: 'school-summon' },
    offense: { label: 'Offense', className: 'school-song' },
    heal: { label: 'Heal', className: 'school-white' },
    debuff: { label: 'Debuff', className: 'school-black' },
  };

const FREELANCER_INHERITANCE_ROWS: readonly {
  job: string;
  inherited: string;
  notInherited: string;
}[] = [
  { job: 'Knight', inherited: 'Cover', notInherited: 'Two-Handed, Equip Shields/Armor/Swords' },
  { job: 'Monk', inherited: 'Barehanded, Counter (STR 50, STA 50)', notInherited: 'HP +10/20/30%' },
  {
    job: 'Thief',
    inherited: 'Find Passages, Sprint, Vigilance (AGI 40)',
    notInherited: 'Steal, Mug, Scram (commands)',
  },
  { job: 'Blue Mage', inherited: 'Learning', notInherited: 'Blue Magic, Check, Scan' },
  { job: 'Mystic Knight', inherited: 'Magic Shell', notInherited: 'Spellblade Lv.1–6' },
  { job: 'Geomancer', inherited: 'Find Pits, Light Step', notInherited: 'Gaia (command)' },
  { job: 'Ninja', inherited: 'First Strike, Dual-Wield', notInherited: 'Throw, Image, Smoke' },
  { job: 'Samurai', inherited: 'Shirahadori', notInherited: 'Equip Katanas, Zeninage, Iainuki' },
  { job: 'Chemist', inherited: 'Pharmacology', notInherited: 'Mix, Drink, Recover, Revive' },
  {
    job: 'Summoner / Mages / Berserker',
    inherited: 'Summoner MAG 57 ceiling',
    notInherited: 'Berserk (NEVER auto-inherits!), MP +10/30%, Equip Rods/Axes',
  },
];

interface JobDossierCardProps {
  job: JobClassEntry;
  isChecked: boolean;
  isFocused: boolean;
  spoilerSafe: boolean;
  onToggle: (id: string) => void;
}

const JobDossierCard = memo(function JobDossierCard({
  job,
  isChecked,
  isFocused,
  spoilerSafe,
  onToggle,
}: JobDossierCardProps) {
  const crystalDisplay =
    spoilerSafe && job.crystal === 'Sunken Walse' ? 'Secret Shard' : job.crystal;

  return (
    <article
      id={job.id}
      className={`ff5-window flex flex-col gap-3 p-4 scroll-mt-32 sm:scroll-mt-24 ${
        isFocused ? 'ff5-target-highlight' : ''
      }`}
    >
      <CheckBoxRow
        id={`chk-${job.id}`}
        checked={isChecked}
        onToggle={() => onToggle(job.checkId)}
        monoTag={job.totalAbp === 0 ? 'Auto-Master' : `${US_NUMBER.format(job.totalAbp)} ABP`}
        label={job.name}
        badge={
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <span className={`ff5-pill ${CRYSTAL_PILL_CLASS[job.crystal]}`}>{crystalDisplay}</span>
            <span className="rounded bg-teal-950/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-secondary dark:bg-emerald-300/15 dark:text-emerald-200">
              {job.abpLevels.length} Lv
            </span>
          </span>
        }
        subtitle={job.role}
      />

      {/* 4-Column Stat-Mod Strip */}
      <dl className="grid grid-cols-4 gap-1.5 text-center font-mono text-xs">
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted">STR</dt>
          <dd className="font-bold text-ink">{job.statMods.str}</dd>
        </div>
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted">AGI</dt>
          <dd className="font-bold text-ink">{job.statMods.agi}</dd>
        </div>
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted">STA</dt>
          <dd className="font-bold text-ink">{job.statMods.sta}</dd>
        </div>
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted">MAG</dt>
          <dd className="font-bold text-crystal">{job.statMods.mag}</dd>
        </div>
      </dl>

      {/* Equippable Gear & Inheritance */}
      <div className="space-y-1.5 px-0.5 text-xs">
        <p className="text-ink-secondary">
          <strong className="text-ink">Weapons:</strong> {job.equippableWeapons}
        </p>
        <p className="text-ink-secondary">
          <strong className="text-ink">Armor:</strong> {job.equippableArmor}
        </p>
        {job.innatePassives.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <strong className="text-ink">Innate:</strong>
            {job.innatePassives.map((p) => (
              <span
                key={`${job.id}-innate-${p}`}
                className="rounded border border-teal-700/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink dark:border-emerald-300/40 dark:text-emerald-100"
              >
                ★ {p}
              </span>
            ))}
          </div>
        )}
        <p className="text-ink-secondary">
          <strong className="text-ink">Freelancer / Mime Inheritance:</strong>{' '}
          {job.freelancerInheritance}
        </p>
        <p className="text-ink-muted">
          <strong className="text-ink">Synergies:</strong> {job.synergies}
        </p>
      </div>

      {/* Collapsible Level-by-Level ABP Table */}
      {job.abpLevels.length > 0 && (
        <details className="ff5-details mt-auto">
          <summary>
            <span>
              ABP Level Progression ({job.abpLevels.length} levels ·{' '}
              {US_NUMBER.format(job.totalAbp)} ABP)
            </span>
            <ChevronDown className="ff5-details-chevron h-4 w-4 shrink-0" aria-hidden="true" />
          </summary>
          <div
            className="overflow-x-auto p-3"
            tabIndex={0}
            role="region"
            aria-label={`${job.name} ABP level progression table`}
          >
            <table className="w-full min-w-[480px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b-2 ff5-divider font-display text-[11px] uppercase tracking-wider text-drake">
                  <th className="py-1.5 pr-2">Lv</th>
                  <th className="py-1.5 pr-2">+ABP</th>
                  <th className="py-1.5 pr-2">Cum.</th>
                  <th className="py-1.5 pr-2">Ability</th>
                  <th className="py-1.5 pr-2">Type</th>
                  <th className="py-1.5">Effect</th>
                </tr>
              </thead>
              <tbody className="divide-y ff5-divider">
                {job.abpLevels.map((lvl) => (
                  <tr key={`${job.id}-lv-${lvl.level}`}>
                    <td className="whitespace-nowrap py-1.5 pr-2 font-mono font-bold text-ink">
                      Lv.{lvl.level}
                    </td>
                    <td className="whitespace-nowrap py-1.5 pr-2 font-mono text-ink-secondary">
                      {lvl.abp}
                    </td>
                    <td className="whitespace-nowrap py-1.5 pr-2 font-mono font-semibold text-crystal">
                      {lvl.cumulativeAbp}
                    </td>
                    <td className="whitespace-nowrap py-1.5 pr-2 font-semibold text-ink">
                      {lvl.ability}
                      {lvl.innate ? ' ★' : ''}
                    </td>
                    <td className="whitespace-nowrap py-1.5 pr-2 font-mono text-[10px] uppercase text-ink-muted">
                      {lvl.kind}
                    </td>
                    <td className="py-1.5 text-ink-secondary">{lvl.effect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </article>
  );
});

export function JobsAndAbilitiesView({
  checked,
  spoilerSafe,
  platform,
  highlightId,
  highlightNonce = 0,
  onToggleChecked,
}: JobsAndAbilitiesViewProps) {
  const [crystalFilter, setCrystalFilter] = useState<'all' | JobClassEntry['crystal']>('all');
  const [remainingOnly, setRemainingOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [refTab, setRefTab] = useState<RefTab>('mix');
  const [mixCategory, setMixCategory] = useState<'all' | MixRecipeEntry['category']>('all');
  const [mixQuery, setMixQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const deferredMixQuery = useDeferredValue(mixQuery);
  const refTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const jumpTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!highlightId) return;

    const scrollTarget = (elId: string, block: ScrollLogicalPosition = 'start') => {
      setFocusedId(elId);
      const timerId = window.setTimeout(() => {
        document.getElementById(elId)?.scrollIntoView({
          behavior: getScrollBehavior(),
          block,
        });
      }, 45);
      return () => window.clearTimeout(timerId);
    };

    if (
      highlightId === 'sub-ability-mix' ||
      highlightId === 'mix-recipes' ||
      highlightId.startsWith('mix-')
    ) {
      setRefTab('mix');
      setMixCategory('all');
      setMixQuery('');
      return scrollTarget('sub-ability-reference', 'start');
    }
    if (highlightId === 'sub-ability-gaia' || highlightId === 'gaia-terrains') {
      setRefTab('gaia');
      return scrollTarget('sub-ability-reference', 'start');
    }
    if (
      highlightId === 'sub-ability-animals' ||
      highlightId === 'sub-ability-dance' ||
      highlightId === 'animals-dances'
    ) {
      setRefTab('animals-dances');
      return scrollTarget('sub-ability-reference', 'start');
    }
    if (
      highlightId === 'sub-ability-spellblade' ||
      highlightId === 'spellblade-inheritance'
    ) {
      setRefTab('spellblade-inheritance');
      return scrollTarget('sub-ability-reference', 'start');
    }
    if (highlightId === 'gba-bonus-jobs' || highlightId === 'gba-jobs') {
      setRefTab('gba-jobs');
      return scrollTarget('sub-ability-reference', 'start');
    }

    const lower = highlightId.toLowerCase();
    const matchedJob = JOB_CLASSES.find(
      (j) =>
        j.id === highlightId ||
        j.checkId === highlightId ||
        j.name.toLowerCase() === lower ||
        j.abpLevels.some((l) => l.ability.toLowerCase() === lower),
    );
    if (!matchedJob) return;
    setCrystalFilter('all');
    setRemainingOnly(false);
    setQuery('');
    return scrollTarget(matchedJob.id, 'center');
  }, [highlightId, highlightNonce]);

  function handleSelectJobFromSchematic(jobId: string) {
    setCrystalFilter('all');
    setRemainingOnly(false);
    setQuery('');
    setFocusedId(jobId);
    if (jumpTimerRef.current !== null) {
      window.clearTimeout(jumpTimerRef.current);
    }
    jumpTimerRef.current = window.setTimeout(() => {
      jumpTimerRef.current = null;
      document.getElementById(jobId)?.scrollIntoView({
        behavior: getScrollBehavior(),
        block: 'center',
      });
    }, 30);
  }

  function handleRefTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % REF_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + REF_TABS.length) % REF_TABS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = REF_TABS.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = REF_TABS[nextIdx];
    if (target) {
      setRefTab(target.id);
      refTabRefs.current[nextIdx]?.focus();
    }
  }

  const counts = useMemo(() => {
    const done = JOB_CLASSES.filter((j) => Boolean(checked[j.checkId])).length;
    const masteredAbp = JOB_CLASSES.reduce(
      (sum, j) => sum + (checked[j.checkId] ? j.totalAbp : 0),
      0,
    );
    return {
      done,
      total: JOB_CLASSES.length,
      percent: Math.round((done / Math.max(JOB_CLASSES.length, 1)) * 100),
      masteredAbp,
    };
  }, [checked]);

  const jobHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const j of JOB_CLASSES) {
      const levelsText = j.abpLevels.map((l) => `${l.ability} ${l.effect}`).join(' ');
      map.set(
        j.id,
        `${j.name} ${j.crystal} ${j.role} ${j.equippableWeapons} ${j.equippableArmor} ${j.innatePassives.join(' ')} ${j.freelancerInheritance} ${j.synergies} ${levelsText}`.toLowerCase(),
      );
    }
    return map;
  }, []);

  const baseFilteredJobs = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return JOB_CLASSES.filter((j) => {
      if (crystalFilter !== 'all' && j.crystal !== crystalFilter) return false;
      if (!q) return true;
      return jobHaystacks.get(j.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, crystalFilter, jobHaystacks]);

  const visibleJobs = useMemo(
    () => (remainingOnly ? baseFilteredJobs.filter((j) => !checked[j.checkId]) : baseFilteredJobs),
    [baseFilteredJobs, remainingOnly, checked],
  );

  const visibleMixRecipes = useMemo(() => {
    const q = deferredMixQuery.trim().toLowerCase();
    return MIX_RECIPES.filter((r) => {
      if (mixCategory !== 'all' && r.category !== mixCategory) return false;
      if (!q) return true;
      return `${r.name} ${r.ingredients} ${r.effect}`.toLowerCase().includes(q);
    });
  }, [deferredMixQuery, mixCategory]);

  return (
    <div className="space-y-6">
      {/* Header & Mastery Progress */}
      <section className="ff5-window overflow-hidden">
        <div className="ff5-window-header px-3.5 py-4 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
                22 Pixel Remaster Jobs, ABP Tables &amp; Sub-Abilities
              </h1>
              <p className="text-xs text-emerald-100 sm:text-sm">
                Complete PR ABP tables ({US_NUMBER.format(TOTAL_MASTER_ABP)} ABP total; PR Dragoon
                Jump = 10 ABP → 560 ABP), Freelancer/Mime inheritance, Chemist Mix, Gaia, Animals,
                Dances, Spellblade &amp; 4 GBA bonus jobs.
              </p>
            </div>
            <div className="rounded bg-black/30 px-3 py-1.5 text-right font-mono text-xs text-emerald-100">
              <div className="text-sm font-bold text-white">
                {counts.done} / {counts.total} Jobs ({counts.percent}%)
              </div>
              <div>
                {US_NUMBER.format(counts.masteredAbp)} / {US_NUMBER.format(TOTAL_MASTER_ABP)} ABP
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <progress
            className="ff5-progress ff5-progress-drake"
            value={counts.masteredAbp}
            max={Math.max(TOTAL_MASTER_ABP, 1)}
            aria-label="Single-character ABP mastery progress"
          />

          <div className="ff5-gate-pending flex items-start gap-2.5 rounded-lg p-3 text-xs">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300"
              aria-hidden="true"
            />
            <p className="leading-relaxed text-ink-secondary">
              <strong className="text-ink">Management Laborer Warning:</strong> All{' '}
              <strong className="text-ink">22 jobs</strong> ({US_NUMBER.format(TOTAL_MASTER_ABP)}{' '}
              ABP total) must be mastered on <strong className="text-ink">ONE character</strong>—do
              not split mastery across the party if chasing the Platinum/1000G! Freelancer
              auto-masters once the other 21 jobs are complete.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 22-Job Crystal Mastery Matrix Schematic */}
      <section className="ff5-window p-4 sm:p-5" aria-label="22-Job Crystal Mastery Matrix">
        <CrystalJobMatrixSchematic
          jobs={JOB_CLASSES}
          checked={checked}
          spoilerSafe={spoilerSafe}
          selectedJobId={focusedId}
          onSelectJob={handleSelectJobFromSchematic}
        />
      </section>

      {/* Job Filters & 22 Job Dossiers */}
      <section className="ff5-window p-4 sm:p-5" aria-label="Filter 22 job dossiers">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[200px] flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Dual-Wield, Rapid Fire, Dualcast, Zeninage, Mix, Spellblade, Barehanded..."
              className="ff5-input pl-9"
              aria-label="Search 22 jobs and abilities"
            />
          </div>

          <button
            type="button"
            aria-pressed={remainingOnly}
            onClick={() => setRemainingOnly((prev) => !prev)}
            className={`ff5-btn px-2.5 py-1.5 text-xs ${remainingOnly ? 'ff5-btn-primary' : ''}`}
          >
            <span>Unmastered Only</span>
          </button>
        </div>

        <div
          className="mt-3 flex flex-wrap items-center gap-1.5 border-t ff5-divider pt-3"
          role="group"
          aria-label="Filter jobs by Crystal"
        >
          {(
            [
              ['all', 'All Crystals (22)'],
              ['Starter', 'Starter (1)'],
              ['Wind Crystal', 'Wind (6)'],
              ['Water Crystal', 'Water (5)'],
              ['Fire Crystal', 'Fire (5)'],
              ['Earth Crystal', 'Earth (4)'],
              ['Sunken Walse', spoilerSafe ? 'Secret Shard (1)' : 'Sunken Walse (1)'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={crystalFilter === key}
              onClick={() => setCrystalFilter(key)}
              className={`ff5-btn px-2.5 py-1 text-xs ${crystalFilter === key ? 'ff5-btn-viridian' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {visibleJobs.length === 0 ? (
        <div className="ff5-window p-8 text-center">
          <Swords className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
          <p className="mt-2 font-display text-base font-bold text-ink">
            No jobs match your search or crystal filter.
          </p>
        </div>
      ) : (
        <section className="grid gap-3 md:grid-cols-2" aria-label="22 Pixel Remaster Job Dossiers">
          {visibleJobs.map((job) => (
            <JobDossierCard
              key={job.id}
              job={job}
              isChecked={Boolean(checked[job.checkId])}
              isFocused={focusedId === job.id}
              spoilerSafe={spoilerSafe}
              onToggle={onToggleChecked}
            />
          ))}
        </section>
      )}

      {/* 5-Tab Sub-Ability & Mastery Reference */}
      <section
        id="sub-ability-reference"
        className="ff5-window overflow-hidden scroll-mt-32 sm:scroll-mt-24"
        aria-label="Sub-Ability and Mastery Reference"
      >
        <div className="ff5-window-header px-3.5 py-4 sm:px-5">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-white">
              Sub-Ability, Mix, Gaia &amp; Mastery Reference
            </h2>
            <p className="text-xs text-emerald-100">
              Complete Gate 0 mechanical appendices: Chemist Mix, Geomancer Gaia terrains, Ranger
              Animals, Dancer Dances, Spellblade, Freelancer/Mime inheritance &amp; 4 GBA bonus jobs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Sub-ability reference tabs"
            className="mt-3 flex flex-wrap gap-1.5 border-t border-amber-200/25 pt-3"
          >
            {REF_TABS.map((tab, idx) => {
              const selected = refTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`ff5-ref-tab-${tab.id}`}
                  ref={(el) => {
                    refTabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`ff5-ref-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setRefTab(tab.id)}
                  onKeyDown={(e) => handleRefTabKeyDown(e, idx)}
                  className={`ff5-rail-btn text-xs ${selected ? 'ff5-rail-btn-active' : ''}`}
                >
                  {tab.id === 'mix' && <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.id === 'gaia' && <Mountain className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.id === 'animals-dances' && (
                    <Music className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {tab.id === 'spellblade-inheritance' && (
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {tab.id === 'gba-jobs' && (
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 sm:p-5">
          {/* Tab 1: Chemist Mix */}
          {refTab === 'mix' && (
            <div
              id="ff5-ref-panel-mix"
              role="tabpanel"
              aria-labelledby="ff5-ref-tab-mix"
              className="space-y-4"
            >
              <div className="ff5-drake-banner rounded-lg p-3 text-xs leading-relaxed text-ink-secondary">
                <strong className="text-ink">Key PR Chemist Notes:</strong> All Mixes bypass
                Reflect and benefit from <strong className="text-ink">Pharmacology</strong> (2×
                healing). <strong className="text-ink">Hero Cocktail</strong> is a purchasable{' '}
                <span className="font-mono">!Drink</span> item, <em>not</em> a Mix recipe.{' '}
                <strong className="text-ink">Turtle Soup</strong> (Turtle Shell + Antidote) is an
                enemy <em>debuff</em> that halves DEF &amp; MDEF, and PR English uses{' '}
                <strong className="text-ink">Blessed Kiss</strong> (Maiden&apos;s Kiss + Holy Water).
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-[200px] flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={mixQuery}
                    onChange={(e) => setMixQuery(e.target.value)}
                    placeholder="Search Dragon Power, Blessed Kiss, Goliath Tonic, Turtle Soup, Shadowflare..."
                    className="ff5-input pl-9"
                    aria-label="Filter Chemist Mix recipes"
                  />
                </div>
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="group"
                  aria-label="Filter Mix recipes by category"
                >
                  {(['all', 'buff', 'offense', 'heal', 'debuff'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={mixCategory === cat}
                      onClick={() => setMixCategory(cat)}
                      className={`ff5-btn px-2.5 py-1 text-xs ${mixCategory === cat ? 'ff5-btn-viridian' : ''}`}
                    >
                      {cat === 'all' ? `All (${MIX_RECIPES.length})` : MIX_CATEGORY_STYLES[cat].label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="overflow-x-auto"
                tabIndex={0}
                role="region"
                aria-label="Chemist Mix recipes table"
              >
                <table className="w-full min-w-[580px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b-2 ff5-divider font-display text-[11px] uppercase tracking-wider text-drake">
                      <th className="py-2 pr-3">Mix Result</th>
                      <th className="py-2 pr-3">Type</th>
                      <th className="py-2 pr-3">Ingredients</th>
                      <th className="py-2">Verified Effect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y ff5-divider">
                    {visibleMixRecipes.map((r) => {
                      const badge = MIX_CATEGORY_STYLES[r.category];
                      return (
                        <tr key={r.name}>
                          <td className="whitespace-nowrap py-2 pr-3 font-semibold text-ink">
                            {r.name}
                          </td>
                          <td className="py-2 pr-3">
                            <span className={`ff5-pill ${badge.className}`}>{badge.label}</span>
                          </td>
                          <td className="py-2 pr-3 font-mono text-[11px] text-crystal">
                            {r.ingredients}
                          </td>
                          <td className="py-2 text-ink-secondary">{r.effect}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 2: Geomancer Gaia */}
          {refTab === 'gaia' && (
            <div
              id="ff5-ref-panel-gaia"
              role="tabpanel"
              aria-labelledby="ff5-ref-tab-gaia"
              className="space-y-3"
            >
              <p className="text-xs leading-relaxed text-ink-secondary">
                <strong className="text-ink">!Gaia</strong> costs <span className="font-mono">0 MP</span>,
                works while Silenced, and rolls <span className="font-mono">0–Caster Level</span>{' '}
                across terrain slots unlocking at Lv.0 / 11 / 21 / 51. Equip{' '}
                <strong className="text-ink">Light Step</strong> to ignore damage floors.
              </p>
              <div
                className="overflow-x-auto"
                tabIndex={0}
                role="region"
                aria-label="Geomancer Gaia terrain spells table"
              >
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b-2 ff5-divider font-display text-[11px] uppercase tracking-wider text-drake">
                      <th className="py-2 pr-3">Terrain</th>
                      <th className="py-2 pr-3">Gaia Attack Pool</th>
                      <th className="py-2">Applicable Areas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y ff5-divider">
                    {GAIA_TERRAINS.map((g) => (
                      <tr key={g.terrain}>
                        <td className="whitespace-nowrap py-2 pr-3 font-semibold text-ink">
                          {g.terrain}
                        </td>
                        <td className="py-2 pr-3 font-mono text-[11px] text-crystal">{g.spells}</td>
                        <td className="py-2 text-ink-secondary">{g.locations}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 3: Ranger Animals & Dancer Dances */}
          {refTab === 'animals-dances' && (
            <div
              id="ff5-ref-panel-animals-dances"
              role="tabpanel"
              aria-labelledby="ff5-ref-tab-animals-dances"
              className="space-y-6"
            >
              <div className="space-y-2">
                <h3 className="font-display text-sm font-bold text-ink">
                  Ranger !Animals (0 MP Random Woodland Aid)
                </h3>
                <div
                  className="overflow-x-auto"
                  tabIndex={0}
                  role="region"
                  aria-label="Ranger Animals effects table"
                >
                  <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b-2 ff5-divider font-display text-[11px] uppercase tracking-wider text-drake">
                        <th className="py-2 pr-3">Animal</th>
                        <th className="py-2 pr-3">Unlock Level</th>
                        <th className="py-2">Effect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y ff5-divider">
                      {RANGER_ANIMALS.map((a) => (
                        <tr key={a.name}>
                          <td className="whitespace-nowrap py-2 pr-3 font-semibold text-ink">
                            {a.name}
                          </td>
                          <td className="whitespace-nowrap py-2 pr-3 font-mono text-crystal">
                            {a.minLevel}
                          </td>
                          <td className="py-2 text-ink-secondary">{a.effect}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-2 border-t ff5-divider pt-4">
                <h3 className="font-display text-sm font-bold text-ink">
                  Dancer !Dance (0 MP — Lamia&apos;s Tiara / Rainbow Dress / Red Slippers Boost)
                </h3>
                <p className="text-xs text-ink-secondary">
                  Equipping <strong className="text-ink">any one</strong> of Lamia&apos;s Tiara,
                  Rainbow Dress, or Red Slippers replaces Tempting Tango&apos;s 25% roll with{' '}
                  <strong className="text-ink">Sword Dance (50%)</strong>. Boosts do not stack.
                </p>
                <div
                  className="overflow-x-auto"
                  tabIndex={0}
                  role="region"
                  aria-label="Dancer Dance rolls table"
                >
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b-2 ff5-divider font-display text-[11px] uppercase tracking-wider text-drake">
                        <th className="py-2 pr-3">Dance</th>
                        <th className="py-2 pr-3">Base Rate</th>
                        <th className="py-2 pr-3">Boosted Rate</th>
                        <th className="py-2">Effect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y ff5-divider">
                      {DANCER_DANCES.map((d) => (
                        <tr key={d.name}>
                          <td className="whitespace-nowrap py-2 pr-3 font-semibold text-ink">
                            {d.name}
                          </td>
                          <td className="whitespace-nowrap py-2 pr-3 font-mono text-ink-secondary">
                            {d.chanceBase}
                          </td>
                          <td className="whitespace-nowrap py-2 pr-3 font-mono font-bold text-crystal">
                            {d.chanceBoosted}
                          </td>
                          <td className="py-2 text-ink-secondary">{d.effect}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Spellblade & Freelancer/Mime Inheritance */}
          {refTab === 'spellblade-inheritance' && (
            <div
              id="ff5-ref-panel-spellblade-inheritance"
              role="tabpanel"
              aria-labelledby="ff5-ref-tab-spellblade-inheritance"
              className="space-y-6"
            >
              <div className="space-y-2">
                <h3 className="font-display text-sm font-bold text-ink">
                  Mystic Knight !Spellblade Modifiers (Pairs with Rapid Fire + Dual-Wield)
                </h3>
                <div
                  className="overflow-x-auto"
                  tabIndex={0}
                  role="region"
                  aria-label="Mystic Knight Spellblade modifiers table"
                >
                  <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b-2 ff5-divider font-display text-[11px] uppercase tracking-wider text-drake">
                        <th className="py-2 pr-3">Spellblade</th>
                        <th className="py-2">Combat Effect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y ff5-divider">
                      {SPELLBLADE_NOTES.map((row) => (
                        <tr key={row.spell}>
                          <td className="whitespace-nowrap py-2 pr-3 font-semibold text-ink">
                            {row.spell}
                          </td>
                          <td className="py-2 text-ink-secondary">{row.effect}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-2 border-t ff5-divider pt-4">
                <h3 className="font-display text-sm font-bold text-ink">
                  Freelancer &amp; Mime Mastery Inheritance (Per-Stat Maximum: STR 50 · AGI 40 ·
                  STA 50 · MAG 57)
                </h3>
                <p className="text-xs text-ink-secondary">
                  Freelancer (2 free slots, equips ALL gear) and Mime (3 free slots, cannot equip
                  Dancer-exclusive Ribbons/Rainbow Dress) take the{' '}
                  <strong className="text-ink">highest primary stat</strong> from each mastered job
                  plus automatic native passives below.
                </p>
                <div
                  className="overflow-x-auto"
                  tabIndex={0}
                  role="region"
                  aria-label="Freelancer and Mime passive inheritance matrix"
                >
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b-2 ff5-divider font-display text-[11px] uppercase tracking-wider text-drake">
                        <th className="py-2 pr-3">Mastered Job</th>
                        <th className="py-2 pr-3">Auto-Inherited Passive / Peak</th>
                        <th className="py-2">NOT Auto-Inherited (Must Equip)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y ff5-divider">
                      {FREELANCER_INHERITANCE_ROWS.map((row) => (
                        <tr key={row.job}>
                          <td className="whitespace-nowrap py-2 pr-3 font-semibold text-ink">
                            {row.job}
                          </td>
                          <td className="py-2 pr-3 font-medium text-drake">{row.inherited}</td>
                          <td className="py-2 text-ink-secondary">{row.notInherited}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Tab 5: 4 GBA Advance Bonus Jobs */}
          {refTab === 'gba-jobs' && (
            <div
              id="ff5-ref-panel-gba-jobs"
              role="tabpanel"
              aria-labelledby="ff5-ref-tab-gba-jobs"
              className="space-y-4"
            >
              <div
                className={`rounded-lg p-3 text-xs ${
                  platform === 'gba-advance' ? 'recovery-gba border-2' : 'ff5-panel-muted'
                }`}
              >
                <p className="font-bold text-ink">
                  Omitted from Pixel Remaster — Exclusive to Final Fantasy V Advance (GBA / 2013
                  Mobile-Steam)
                </p>
                <p className="mt-1 leading-relaxed text-ink-secondary">
                  Pixel Remaster uses the authentic 22-job roster. These 4 bonus jobs are unlocked
                  only inside the GBA post-game Sealed Temple and do NOT count toward PR&apos;s{' '}
                  <span className="font-mono">Management Laborer</span> trophy.
                </p>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {GBA_BONUS_JOBS.map((gbaJob) => {
                  const safeUnlock = spoilerSafe
                    ? gbaJob.unlock.replace(/Enuo/gi, 'the Sealed Temple final boss')
                    : gbaJob.unlock;
                  const safeNote = spoilerSafe
                    ? gbaJob.note.replace(/Enuo/gi, 'the Sealed Temple final boss')
                    : gbaJob.note;
                  return (
                    <article key={gbaJob.name} className="ff5-panel space-y-2 p-3.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-ink">{gbaJob.name}</h3>
                        <RecoveryBadge status="gba-advance-only" compact />
                      </div>
                      <p className="text-ink-secondary">
                        <strong className="text-ink">Unlock:</strong> {safeUnlock}
                      </p>
                      <p className="font-mono text-[11px] text-crystal">{gbaJob.abilities}</p>
                      <p className="leading-relaxed text-ink-muted">{safeNote}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
