import { memo, useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckSquare,
  Flame,
  Info,
  Search,
  ShieldAlert,
  Sparkles,
  Square,
  Swords,
} from 'lucide-react';
import {
  BESTIARY,
  GILGAMESH_GENJI_STEALS,
  MISSABLE_BESTIARY_COUNT,
} from '../../data/bestiary';
import { getScrollBehavior } from '../../lib/scroll';
import { resolveSpoilerText } from '../../lib/spoiler';
import type { BestiaryEntry } from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { SpoilerText } from '../ui/SpoilerText';

const US_NUMBER = new Intl.NumberFormat('en-US');
const BESTIARY_PAGE_SIZE = 60;

interface BestiaryCardProps {
  entry: BestiaryEntry;
  isChecked: boolean;
  isFocused: boolean;
  spoilerSafe: boolean;
  onToggle: (id: string) => void;
}

const BestiaryCard = memo(function BestiaryCard({
  entry,
  isChecked,
  isFocused,
  spoilerSafe,
  onToggle,
}: BestiaryCardProps) {
  const steals = entry.drops.filter((d) => d.kind === 'steal');
  const drops = entry.drops.filter((d) => d.kind === 'drop');
  const worldLabel =
    entry.world === 4 ? (spoilerSafe ? 'Final Domain' : 'Rift') : `World ${entry.world}`;

  return (
    <article
      id={entry.id}
      data-bestiary-no={entry.no}
      className={`ff5-window flex flex-col gap-2.5 p-3.5 scroll-mt-32 sm:scroll-mt-24 ${
        isFocused ? 'ff5-target-highlight' : ''
      }`}
    >
      <CheckBoxRow
        id={`chk-${entry.id}`}
        checked={isChecked}
        onToggle={() => onToggle(entry.id)}
        monoTag={`#${entry.no}`}
        label={
          <SpoilerText
            safeText={entry.name}
            spoilerText={entry.spoilerName}
            spoilerSafe={spoilerSafe}
          />
        }
        badge={
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-teal-950/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-secondary dark:bg-emerald-300/15 dark:text-emerald-200">
              {worldLabel}
            </span>
            {entry.isMissable && (
              <span className="ff5-pill recovery-missable">
                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                <span>Missable</span>
              </span>
            )}
            {entry.isBoss && (
              <span className="ff5-pill school-song">
                <Swords className="h-3 w-3" aria-hidden="true" />
                <span>Boss</span>
              </span>
            )}
            {entry.blueMagic && (
              <span className="ff5-pill school-blue">
                <span>Blue: {entry.blueMagic}</span>
              </span>
            )}
            {entry.isRare && (
              <span className="ff5-pill recovery-cutoff">
                <Flame className="h-3 w-3" aria-hidden="true" />
                <span>Rare{entry.rareRate ? ` · ${entry.rareRate}` : ''}</span>
              </span>
            )}
          </span>
        }
      />

      {/* Missable Cutoff Warning */}
      {entry.isMissable && entry.missableCutoff && (
        <p className="rounded border border-rose-700/45 bg-rose-700/10 px-2.5 py-1 text-xs font-semibold text-rose-950 dark:border-rose-400/45 dark:bg-rose-500/20 dark:text-rose-100">
          Cutoff: {entry.missableCutoff}
        </p>
      )}

      {/* 5-Column Stat Strip */}
      <dl className="grid grid-cols-5 gap-1 text-center font-mono text-xs">
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted">Lv</dt>
          <dd className="font-bold text-ink">{entry.level}</dd>
        </div>
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted">HP</dt>
          <dd className="font-bold text-ink">{entry.hp}</dd>
        </div>
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted" title="Ability Points">ABP</dt>
          <dd className="font-bold text-drake">{entry.abp}</dd>
        </div>
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted">Gil</dt>
          <dd className="font-bold text-crystal">{US_NUMBER.format(entry.gil)}</dd>
        </div>
        <div className="ff5-panel-muted p-1.5">
          <dt className="text-[10px] uppercase text-ink-muted">EXP</dt>
          <dd className="font-bold text-ink">{US_NUMBER.format(entry.exp)}</dd>
        </div>
      </dl>

      {/* Weaknesses / Elemental Resists / Status Vulnerabilities */}
      <div className="space-y-1 px-0.5 text-xs">
        <p className="text-ink-secondary">
          <strong className="text-orange-800 dark:text-orange-300">Weaknesses:</strong>{' '}
          {entry.weaknesses}
        </p>
        <p className="text-ink-secondary">
          <strong className="text-teal-800 dark:text-emerald-300">Elemental Resistances:</strong>{' '}
          {entry.elementalResistances}
        </p>
        <p className="text-ink-secondary">
          <strong className="text-amber-800 dark:text-amber-300">Statuses That Work:</strong>{' '}
          {entry.statusVulnerabilities}
        </p>
      </div>

      {/* Structured Drops & Steals */}
      <div className="space-y-1 px-0.5 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <strong className="text-ink">Drops:</strong>
          {drops.length > 0 ? (
            drops.map((d) => (
              <span
                key={`${entry.id}-drop-${d.item}`}
                className="rounded border border-teal-700/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink dark:border-amber-300/40 dark:bg-emerald-400/15 dark:text-emerald-100"
              >
                {resolveSpoilerText(d.item, d.spoilerItem, spoilerSafe, false)}
              </span>
            ))
          ) : (
            <span className="text-ink-muted">None</span>
          )}
        </div>

        {steals.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <strong className="text-ink">Steal:</strong>
            {steals.map((s) => (
              <span
                key={`${entry.id}-steal-${s.item}`}
                className="rounded border border-amber-700/45 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink dark:border-amber-300/45 dark:bg-amber-400/15 dark:text-amber-100"
              >
                {resolveSpoilerText(s.item, s.spoilerItem, spoilerSafe, false)}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-auto space-y-1 border-t ff5-divider pt-2 text-xs">
        <p className="text-ink-secondary">
          <strong className="text-ink">Locations:</strong> {entry.locations}
        </p>
        <p className="text-ink-muted">{entry.notes}</p>
      </div>
    </article>
  );
});

interface BestiaryViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  highlightId?: string | null;
  highlightNonce?: number;
  onToggleChecked: (id: string, value?: boolean) => void;
  onSetManyChecked: (ids: readonly string[], value: boolean) => void;
}

export function BestiaryView({
  checked,
  spoilerSafe,
  highlightId,
  highlightNonce = 0,
  onToggleChecked,
  onSetManyChecked,
}: BestiaryViewProps) {
  const [query, setQuery] = useState('');
  const [worldFilter, setWorldFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [tagFilter, setTagFilter] = useState<
    'all' | 'missable' | 'bosses' | 'blue' | 'rare' | 'drops' | 'remaining' | 'done'
  >('all');
  const [focusedEntryId, setFocusedEntryId] = useState<string | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(BESTIARY_PAGE_SIZE);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    if (!highlightId) return;
    if (highlightId === 'missable-bestiary') {
      setWorldFilter('all');
      setTagFilter('missable');
      setQuery('');
      setVisibleLimit(BESTIARY_PAGE_SIZE);
      setFocusedEntryId(null);
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      return;
    }
    if (highlightId === 'genji-steals') {
      setWorldFilter('all');
      setTagFilter('bosses');
      setQuery('Gilgamesh');
      setVisibleLimit(BESTIARY_PAGE_SIZE);
      setFocusedEntryId('genji-steals');
      const timerId = window.setTimeout(() => {
        document.getElementById('genji-steals')?.scrollIntoView({
          behavior: getScrollBehavior(),
          block: 'start',
        });
      }, 40);
      return () => window.clearTimeout(timerId);
    }

    const normalized = highlightId.replace(/^#/, '').padStart(3, '0');
    const matched = BESTIARY.find(
      (entry) =>
        entry.id === highlightId || entry.no === highlightId || entry.no === normalized,
    );
    if (!matched) return;
    const worldEntries = BESTIARY.filter((e) => e.world === matched.world);
    const idxInWorld = worldEntries.findIndex((e) => e.id === matched.id);
    setFocusedEntryId(matched.id);
    setWorldFilter(matched.world);
    setTagFilter('all');
    setQuery('');
    setVisibleLimit(Math.max(BESTIARY_PAGE_SIZE, idxInWorld + 12));
    const timerId = window.setTimeout(() => {
      document.getElementById(matched.id)?.scrollIntoView({
        behavior: getScrollBehavior(),
        block: 'center',
      });
    }, 45);
    return () => window.clearTimeout(timerId);
  }, [highlightId, highlightNonce]);

  const stats = useMemo(() => {
    const done = BESTIARY.filter((m) => Boolean(checked[m.id])).length;
    const bosses = BESTIARY.filter((m) => m.isBoss);
    const bossesDone = bosses.filter((m) => Boolean(checked[m.id])).length;
    const missables = BESTIARY.filter((m) => m.isMissable);
    const remainingMissables = missables.filter((m) => !checked[m.id]);
    const blueMages = BESTIARY.filter((m) => Boolean(m.blueMagic));
    const rares = BESTIARY.filter((m) => m.isRare);
    const remainingRares = rares.filter((m) => !checked[m.id]);
    return {
      done,
      total: BESTIARY.length,
      percent: Math.round((done / Math.max(BESTIARY.length, 1)) * 100),
      bossesDone,
      bossesTotal: bosses.length,
      missables,
      remainingMissables,
      blueTotal: blueMages.length,
      rares,
      remainingRares,
    };
  }, [checked]);

  const haystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const entry of BESTIARY) {
      const searchableName = spoilerSafe
        ? entry.name
        : `${entry.name} ${entry.spoilerName ?? ''}`;
      const dropsText = entry.drops
        .map((d) =>
          spoilerSafe
            ? `${d.kind} ${d.item}`
            : `${d.kind} ${d.item} ${d.spoilerItem ?? ''}`,
        )
        .join(' ');
      map.set(
        entry.id,
        `${entry.no} ${searchableName} ${entry.locations} ${entry.weaknesses} ${entry.elementalResistances} ${entry.statusVulnerabilities} ${entry.blueMagic ?? ''} ${dropsText} ${entry.missableCutoff ?? ''} ${entry.notes}`.toLowerCase(),
      );
    }
    return map;
  }, [spoilerSafe]);

  const baseFiltered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase().replace(/^#/, '');
    return BESTIARY.filter((entry) => {
      if (worldFilter !== 'all' && entry.world !== worldFilter) return false;
      if (tagFilter === 'missable' && !entry.isMissable) return false;
      if (tagFilter === 'bosses' && !entry.isBoss) return false;
      if (tagFilter === 'blue' && !entry.blueMagic) return false;
      if (tagFilter === 'rare' && !entry.isRare) return false;
      if (tagFilter === 'drops' && entry.drops.length === 0) return false;
      if (!q) return true;
      return haystacks.get(entry.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, worldFilter, tagFilter, haystacks]);

  const filtered = useMemo(() => {
    if (tagFilter === 'remaining') {
      return baseFiltered.filter((entry) => !checked[entry.id]);
    }
    if (tagFilter === 'done') {
      return baseFiltered.filter((entry) => Boolean(checked[entry.id]));
    }
    return baseFiltered;
  }, [baseFiltered, tagFilter, checked]);

  const visibleIds = useMemo(() => filtered.map((e) => e.id), [filtered]);
  const renderedEntries = useMemo(
    () => filtered.slice(0, visibleLimit),
    [filtered, visibleLimit],
  );

  return (
    <div className="space-y-6">
      {/* Header & Progress */}
      <section className="ff5-window overflow-hidden">
        <div className="ff5-window-header px-3.5 py-4 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
                Bestiary Tracker ({BESTIARY.length} Pixel Remaster Entries)
              </h1>
              <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                Complete #001 Goblin through{' '}
                {spoilerSafe ? '#302 Final Void Entity' : '#302 Neo Exdeath'} — 228 regular +{' '}
                {stats.bossesTotal} bosses · {MISSABLE_BESTIARY_COUNT} one-run missables.
              </p>
            </div>
            <div className="rounded bg-black/30 px-3 py-1.5 text-right font-mono text-xs text-emerald-100">
              <div className="text-sm font-bold text-white">
                {stats.done} / {stats.total} ({stats.percent}%)
              </div>
              <div>
                Missables {stats.missables.length - stats.remainingMissables.length}/
                {stats.missables.length} · Bosses {stats.bossesDone}/{stats.bossesTotal}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <progress
            className="ff5-progress ff5-progress-drake"
            value={stats.done}
            max={Math.max(stats.total, 1)}
            aria-label="Bestiary completion"
          />

          {/* PR Shared Bestiary & Conditional Spawn Banner */}
          <div className="ff5-drake-banner flex items-start gap-2.5 rounded-lg p-3 text-xs">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-teal-800 dark:text-amber-200"
              aria-hidden="true"
            />
            <p className="leading-relaxed text-ink-secondary">
              Pixel Remaster shares its 302 Bestiary entries across saves. It doesn’t include the
              21 extra entries from GBA Advance. Some enemies only appear under certain conditions.
              Defeat the three Cur Nakks first to bring out <strong>#238 Iron Claw</strong>, and let
              Magissa call <strong>#233 Forza</strong> before you beat her. In the third Gilgamesh
              fight, lower him below 6,000 HP for <strong>#263 Enkidu</strong>. Let an Alte Roite
              transform to fight <strong>#291 Jura Aevis</strong>.
            </p>
          </div>

          <p className="text-xs leading-relaxed text-ink-secondary">
            <strong>Pixel Remaster loot:</strong> Steal has a 40% base chance, or 80% with
            Thief&apos;s Gloves. If that roll succeeds, the game picks the common slot ~96.1%
            (246/256) of the time or the rare slot ~3.9% (10/256) of the time. An enemy with a drop
            gives its item at 100% or 6.25% (1/16). A guaranteed item takes priority over a rare drop.
          </p>
          {/* 4 Gilgamesh Genji Steals Banner */}
          <section
            id="genji-steals"
            aria-label="All 4 Gilgamesh Genji Steals sequence"
            className={`ff5-gate-cutoff space-y-2.5 rounded-lg p-3.5 text-xs scroll-mt-32 sm:scroll-mt-24 ${
              focusedEntryId === 'genji-steals' ? 'ff5-target-highlight' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                <ShieldAlert
                  className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300"
                  aria-hidden="true"
                />
                <span>All 4 Gilgamesh Genji Steals (Open the 11F Empty Chest!)</span>
              </h2>
              <span className="rounded bg-amber-300 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                Shield = Solo #295 · Armor = Assist #298
              </span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {GILGAMESH_GENJI_STEALS.map((g) => {
                const safeLocation = spoilerSafe
                  ? g.location
                      .replace(/Castle Exdeath/gi, 'World 2 Final Citadel')
                      .replace(/Interdimensional Rift/gi, 'Final Domain')
                      .replace(/Necrophobe/gi, 'Final Guardian')
                  : g.location;
                const safeHpPhase = spoilerSafe
                  ? g.hpPhase
                      .replace(/Exdeath/gi, 'the citadel lord')
                      .replace(/Necrophobe/gi, 'the final guardian')
                  : g.hpPhase;
                const safeTrap = spoilerSafe
                  ? g.trap
                      .replace(/Exdeath/gi, 'the citadel lord')
                      .replace(/Necrophobe/gi, 'the guardian')
                  : g.trap;
                return (
                  <div key={g.bestiaryNo} className="ff5-panel flex flex-col gap-1 p-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-xs font-bold text-ink">{g.piece}</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-pressed={Boolean(checked[g.pickupId])}
                          onClick={() => onToggleChecked(g.pickupId)}
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                            checked[g.pickupId]
                              ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                              : 'border-rose-700/45 bg-rose-500/15 text-ink hover:bg-rose-500/25 dark:border-rose-300/45'
                          }`}
                        >
                          {checked[g.pickupId] ? 'Stolen ✓' : 'Mark Stolen'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setWorldFilter('all');
                            setTagFilter('all');
                            setVisibleLimit(BESTIARY_PAGE_SIZE);
                            setQuery(g.bestiaryNo);
                          }}
                          className="rounded border border-teal-700/45 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink hover:bg-emerald-500/25 dark:border-amber-300/45"
                        >
                          #{g.bestiaryNo}
                        </button>
                      </div>
                    </div>
                    <p className="font-semibold text-drake">{safeLocation}</p>
                    <p className="font-mono text-[11px] text-crystal">{safeHpPhase}</p>
                    <p className="leading-relaxed text-ink-muted">{safeTrap}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Unlogged Missables & Rare Spawns Watch */}
          {(stats.remainingMissables.length > 0 || stats.remainingRares.length > 0) && (
            <div className="grid gap-3 lg:grid-cols-2">
              {stats.remainingMissables.length > 0 && (
                <div className="ff5-gate-cutoff rounded-md p-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-bold text-ink">
                      <AlertTriangle
                        className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300"
                        aria-hidden="true"
                      />
                      <span>
                        One-Run Missables Unlogged ({stats.remainingMissables.length}/
                        {stats.missables.length})
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setTagFilter('missable')}
                      className="ff5-btn px-2.5 py-1 text-xs"
                    >
                      Filter Missables
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {stats.remainingMissables.slice(0, 18).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setFocusedEntryId(m.id);
                          setWorldFilter('all');
                          setTagFilter('all');
                          setQuery(m.no);
                        }}
                        className="min-h-6 rounded border border-rose-700/50 bg-rose-600/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-ink hover:bg-rose-600/25 dark:border-rose-300/50 dark:text-rose-100"
                      >
                        #{m.no} {resolveSpoilerText(m.name, m.spoilerName, spoilerSafe, false)}
                      </button>
                    ))}
                    {stats.remainingMissables.length > 18 && (
                      <span className="self-center font-mono text-[11px] text-ink-muted">
                        +{stats.remainingMissables.length - 18} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {stats.remainingRares.length > 0 && (
                <div className="ff5-gate-pending rounded-md p-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-bold text-ink">
                      <Sparkles
                        className="h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300"
                        aria-hidden="true"
                      />
                      <span>Rare Spawns Unlogged ({stats.remainingRares.length})</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setTagFilter('rare')}
                      className="ff5-btn px-2.5 py-1 text-xs"
                    >
                      Filter Rare Spawns
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {stats.remainingRares.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setFocusedEntryId(r.id);
                          setWorldFilter('all');
                          setTagFilter('all');
                          setQuery(r.no);
                        }}
                        className="min-h-6 rounded border border-amber-700/50 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-ink hover:bg-amber-500/25 dark:border-amber-300/50 dark:text-amber-100"
                      >
                        #{r.no} {resolveSpoilerText(r.name, r.spoilerName, spoilerSafe, false)}
                        {r.rareRate ? ` (${r.rareRate})` : ''}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Search & World Filters */}
          <div className="flex flex-wrap items-center gap-2 border-t ff5-divider pt-3">
            <div className="relative min-w-[200px] flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search #238, Iron Claw, Gilgamesh, Genji, Stingray, Mover, Skull Eater, Blue Magic..."
                className="ff5-input pl-9"
                aria-label="Search 302 bestiary entries"
              />
            </div>

            <div
              className="flex flex-wrap items-center gap-1"
              role="group"
              aria-label="Filter bestiary by World"
            >
              {(
                [
                  ['all', 'All Worlds'],
                  [1, 'World 1'],
                  [2, 'World 2'],
                  [3, 'World 3'],
                  [4, spoilerSafe ? 'Final Domain' : 'Rift'],
                ] as const
              ).map(([w, label]) => (
                <button
                  key={String(w)}
                  type="button"
                  aria-pressed={worldFilter === w}
                  onClick={() => {
                    setWorldFilter(w);
                    setVisibleLimit(BESTIARY_PAGE_SIZE);
                  }}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${worldFilter === w ? 'ff5-btn-viridian' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Pills & Bulk Check */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter bestiary by category"
            >
              {(
                [
                  ['all', 'All'],
                  ['missable', `Missable (${stats.missables.length})`],
                  ['bosses', `Bosses (${stats.bossesTotal})`],
                  ['blue', `Blue Magic (${stats.blueTotal})`],
                  ['rare', 'Rare'],
                  ['drops', 'Drops / Steals'],
                  ['remaining', 'Remaining'],
                  ['done', 'Logged'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={tagFilter === key}
                  onClick={() => {
                    setTagFilter(key);
                    setVisibleLimit(BESTIARY_PAGE_SIZE);
                  }}
                  className={`ff5-btn px-2.5 py-1 text-xs ${
                    tagFilter === key
                      ? key === 'missable'
                        ? 'ff5-btn-danger'
                        : 'ff5-btn-primary'
                      : ''
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {visibleIds.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSetManyChecked(visibleIds, true)}
                  className="ff5-btn px-2.5 py-1 text-xs"
                  title="Mark all currently filtered monsters as logged"
                >
                  <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mark {visibleIds.length} Shown</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetManyChecked(visibleIds, false)}
                  className="ff5-btn px-2.5 py-1 text-xs"
                  title="Uncheck all currently filtered monsters"
                >
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear Shown</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bestiary Grid */}
      {filtered.length === 0 ? (
        <div className="ff5-window p-8 text-center">
          <BookOpen className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
          <p className="mt-2 font-display text-base font-bold text-ink">
            No bestiary entries match your search or filters.
          </p>
        </div>
      ) : (
        <>
          <section className="grid gap-3 md:grid-cols-2" aria-label="Bestiary entries">
            {renderedEntries.map((entry) => (
              <BestiaryCard
                key={entry.id}
                entry={entry}
                isChecked={Boolean(checked[entry.id])}
                isFocused={focusedEntryId === entry.id}
                spoilerSafe={spoilerSafe}
                onToggle={onToggleChecked}
              />
            ))}
          </section>
          {filtered.length > renderedEntries.length && (
            <div className="ff5-window flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs">
              <span className="font-mono text-ink-muted">
                Showing {renderedEntries.length} of {filtered.length} matching entries
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleLimit((prev) => Math.min(filtered.length, prev + BESTIARY_PAGE_SIZE))
                  }
                  className="ff5-btn ff5-btn-viridian px-3 py-1.5 text-xs"
                >
                  Show {Math.min(BESTIARY_PAGE_SIZE, filtered.length - renderedEntries.length)} More
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleLimit(filtered.length)}
                  className="ff5-btn px-3 py-1.5 text-xs"
                >
                  Show All ({filtered.length})
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
