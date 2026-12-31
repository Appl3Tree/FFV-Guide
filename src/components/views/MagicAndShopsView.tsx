import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  AlertTriangle,
  Coins,
  Flame,
  Music,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { MAGIC_SPELLS, TOWN_SHOPS } from '../../data/magicAndShops';
import { getScrollBehavior } from '../../lib/scroll';
import { resolveSpoilerText } from '../../lib/spoiler';
import type { GuidePlatform, MagicSpell, SpellSchool, TownShopEntry } from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { SpoilerText } from '../ui/SpoilerText';

const US_NUMBER = new Intl.NumberFormat('en-US');

interface MagicAndShopsViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  platform: GuidePlatform;
  highlightId?: string | null;
  highlightNonce?: number;
  onToggleChecked: (id: string, value?: boolean) => void;
}

type MagicTab = 'core' | 'blue' | 'songs' | 'shops';

const MAGIC_TABS: readonly { id: MagicTab; label: string }[] = [
  { id: 'core', label: 'White / Black / Time / Summon' },
  { id: 'blue', label: '30 Blue Magic' },
  { id: 'songs', label: '8 Bard Songs' },
  { id: 'shops', label: 'Town Shops' },
];

const SHOP_REGIONS: readonly TownShopEntry['region'][] = [
  'World 1',
  'World 2',
  'World 3 & Hidden',
];

const SCHOOL_BADGE: Record<SpellSchool, { label: string; className: string }> = {
  white: { label: 'White', className: 'school-white' },
  black: { label: 'Black', className: 'school-black' },
  time: { label: 'Time', className: 'school-time' },
  summon: { label: 'Summon', className: 'school-summon' },
  blue: { label: 'Blue Magic', className: 'school-blue' },
  song: { label: 'Bard Song', className: 'school-song' },
};

interface SpellCardProps {
  spell: MagicSpell;
  isChecked: boolean;
  isFocused: boolean;
  spoilerSafe: boolean;
  onToggle: (id: string) => void;
}

const SpellCard = memo(function SpellCard({
  spell,
  isChecked,
  isFocused,
  spoilerSafe,
  onToggle,
}: SpellCardProps) {
  const badge = SCHOOL_BADGE[spell.school];
  return (
    <article
      id={spell.id}
      className={`ff5-window flex flex-col gap-2.5 p-4 scroll-mt-32 sm:scroll-mt-24 ${
        isFocused ? 'ff5-target-highlight' : ''
      }`}
    >
      <CheckBoxRow
        id={`chk-${spell.id}`}
        checked={isChecked}
        onToggle={() => onToggle(spell.id)}
        monoTag={spell.tier ? `Lv.${spell.tier} · ${spell.mp} MP` : `${spell.mp} MP`}
        label={
          <SpoilerText
            safeText={spell.name}
            spoilerText={spell.spoilerName}
            spoilerSafe={spoilerSafe}
          />
        }
        badge={
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <span className={`ff5-pill ${badge.className}`}>{badge.label}</span>
            <RecoveryBadge status={spell.recovery} compact />
            {spell.requiresControlOrReflect && (
              <span className="rounded bg-amber-300 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                {spell.requiresControlOrReflect}
              </span>
            )}
            {spell.recommended && (
              <span className="ff5-pill recovery-cutoff">
                <Star className="h-3 w-3" aria-hidden="true" />
                <span>Core Pick</span>
              </span>
            )}
          </span>
        }
      />

      <p className="px-1 text-xs leading-relaxed text-ink-secondary">{spell.effect}</p>
      <div className="mt-auto space-y-1 border-t ff5-divider px-1 pt-2 text-xs">
        <p className="text-ink-secondary">
          <strong className="text-ink">
            {spell.school === 'blue' ? 'Earliest Chance to Learn:' : 'Where to Get It:'}
          </strong>{' '}
          {spell.source}
          {spell.cost && spell.cost !== '—' && spell.cost !== '0 Gil' ? (
            <span className="ml-2 font-mono font-semibold text-crystal">({spell.cost})</span>
          ) : null}
        </p>
        {spell.fallbackSource && (
          <p className="text-ink-muted">
            <strong className="text-ink">Where to Learn It Later:</strong> {spell.fallbackSource}
          </p>
        )}
      </div>
    </article>
  );
});

export function MagicAndShopsView({
  checked,
  spoilerSafe,
  platform,
  highlightId,
  highlightNonce = 0,
  onToggleChecked,
}: MagicAndShopsViewProps) {
  const [activeTab, setActiveTab] = useState<MagicTab>('core');
  const [query, setQuery] = useState('');
  const [coreSchool, setCoreSchool] = useState<'all' | 'white' | 'black' | 'time' | 'summon'>(
    'all',
  );
  const [controlReflectOnly, setControlReflectOnly] = useState(false);
  const [missableOnly, setMissableOnly] = useState(false);
  const [recommendedOnly, setRecommendedOnly] = useState(false);
  const [remainingOnly, setRemainingOnly] = useState(false);
  const [regionFilter, setRegionFilter] = useState<'all' | TownShopEntry['region']>('all');
  const [selectedTownId, setSelectedTownId] = useState<string>('all');
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastConsumedNonceRef = useRef(-1);
  const jumpTimerRef = useRef<number | null>(null);
  const spoilerSafeRef = useRef(spoilerSafe);
  spoilerSafeRef.current = spoilerSafe;

  function handleSelectTab(nextTab: MagicTab) {
    lastConsumedNonceRef.current = highlightNonce;
    if (jumpTimerRef.current !== null) {
      window.clearTimeout(jumpTimerRef.current);
      jumpTimerRef.current = null;
    }
    setActiveTab(nextTab);
    if (nextTab === 'blue') {
      setMissableOnly(false);
    }
  }

  useEffect(() => {
    if (!highlightId || highlightNonce === lastConsumedNonceRef.current) return;

    if (highlightId === 'blue-magic') {
      lastConsumedNonceRef.current = highlightNonce;
      setActiveTab('blue');
      setQuery('');
      setControlReflectOnly(false);
      setMissableOnly(false);
      setRecommendedOnly(false);
      setRemainingOnly(false);
      setFocusedId(null);
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      return;
    }

    if (highlightId === 'bard-songs') {
      lastConsumedNonceRef.current = highlightNonce;
      setActiveTab('songs');
      setQuery('');
      setMissableOnly(false);
      setRemainingOnly(false);
      setFocusedId(null);
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      return;
    }

    const lower = highlightId.toLowerCase();
    const matchedTown = TOWN_SHOPS.find(
      (t) =>
        t.id === highlightId ||
        t.town.toLowerCase() === lower ||
        (!spoilerSafeRef.current && t.spoilerTown?.toLowerCase() === lower),
    );
    if (matchedTown) {
      setActiveTab('shops');
      setQuery('');
      setRegionFilter('all');
      setSelectedTownId(matchedTown.id);
      setFocusedId(matchedTown.id);
      const timerId = window.setTimeout(() => {
        jumpTimerRef.current = null;
        lastConsumedNonceRef.current = highlightNonce;
        document.getElementById(matchedTown.id)?.scrollIntoView({
          behavior: getScrollBehavior(),
          block: 'start',
        });
      }, 45);
      jumpTimerRef.current = timerId;
      return () => {
        window.clearTimeout(timerId);
        if (jumpTimerRef.current === timerId) {
          jumpTimerRef.current = null;
        }
      };
    }

    const matchedSpell = MAGIC_SPELLS.find(
      (s) => s.id === highlightId || s.name.toLowerCase() === lower,
    );
    if (matchedSpell) {
      if (matchedSpell.school === 'blue') {
        setActiveTab('blue');
      } else if (matchedSpell.school === 'song') {
        setActiveTab('songs');
      } else {
        setActiveTab('core');
        setCoreSchool('all');
      }
      setQuery('');
      setControlReflectOnly(false);
      setMissableOnly(false);
      setRecommendedOnly(false);
      setRemainingOnly(false);
      setFocusedId(matchedSpell.id);
      const timerId = window.setTimeout(() => {
        jumpTimerRef.current = null;
        lastConsumedNonceRef.current = highlightNonce;
        document.getElementById(matchedSpell.id)?.scrollIntoView({
          behavior: getScrollBehavior(),
          block: 'center',
        });
      }, 45);
      jumpTimerRef.current = timerId;
      return () => {
        window.clearTimeout(timerId);
        if (jumpTimerRef.current === timerId) {
          jumpTimerRef.current = null;
        }
      };
    }

    lastConsumedNonceRef.current = highlightNonce;
  }, [highlightId, highlightNonce]);

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % MAGIC_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + MAGIC_TABS.length) % MAGIC_TABS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = MAGIC_TABS.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = MAGIC_TABS[nextIdx];
    if (target) {
      handleSelectTab(target.id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const counts = useMemo(() => {
    const bySchool = (sc: SpellSchool) => MAGIC_SPELLS.filter((s) => s.school === sc);
    const white = bySchool('white');
    const black = bySchool('black');
    const time = bySchool('time');
    const summon = bySchool('summon');
    const blue = bySchool('blue');
    const song = bySchool('song');
    return {
      totalDone: MAGIC_SPELLS.filter((s) => Boolean(checked[s.id])).length,
      whiteDone: white.filter((s) => Boolean(checked[s.id])).length,
      blackDone: black.filter((s) => Boolean(checked[s.id])).length,
      timeDone: time.filter((s) => Boolean(checked[s.id])).length,
      summonDone: summon.filter((s) => Boolean(checked[s.id])).length,
      blueDone: blue.filter((s) => Boolean(checked[s.id])).length,
      songDone: song.filter((s) => Boolean(checked[s.id])).length,
      whiteTotal: white.length,
      blackTotal: black.length,
      timeTotal: time.length,
      summonTotal: summon.length,
      blueTotal: blue.length,
      songTotal: song.length,
    };
  }, [checked]);

  const spellHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const spell of MAGIC_SPELLS) {
      const searchableName = spoilerSafe
        ? spell.name
        : `${spell.name} ${spell.spoilerName ?? ''}`;
      map.set(
        spell.id,
        `${spell.mp} mp ${searchableName} ${spell.school} ${spell.source} ${spell.fallbackSource ?? ''} ${spell.cost} ${spell.effect} ${spell.requiresControlOrReflect ?? ''}`.toLowerCase(),
      );
    }
    return map;
  }, [spoilerSafe]);

  const townHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const shop of TOWN_SHOPS) {
      const parts = [
        shop.town,
        !spoilerSafe && shop.spoilerTown ? shop.spoilerTown : '',
        shop.region,
        shop.availabilityNote ?? '',
        ...shop.weapons.map((w) => `${w.name} ${w.note ?? ''}`),
        ...shop.armor.map((a) => `${a.name} ${a.note ?? ''}`),
        ...shop.items.map((it) => `${it.name} ${it.note ?? ''}`),
        ...shop.magic.map((m) => `${m.name} ${m.school}`),
      ];
      map.set(shop.id, parts.join(' ').toLowerCase());
    }
    return map;
  }, [spoilerSafe]);

  const baseFilteredSpells = useMemo(() => {
    if (activeTab === 'shops') return [];
    const q = deferredQuery.trim().toLowerCase();
    return MAGIC_SPELLS.filter((spell) => {
      if (activeTab === 'core') {
        if (spell.school === 'blue' || spell.school === 'song') return false;
        if (coreSchool !== 'all' && spell.school !== coreSchool) return false;
      } else if (activeTab === 'blue') {
        if (spell.school !== 'blue') return false;
        if (controlReflectOnly && !spell.requiresControlOrReflect) return false;
      } else if (activeTab === 'songs') {
        if (spell.school !== 'song') return false;
      }
      if (
        activeTab !== 'blue' &&
        missableOnly &&
        spell.recovery !== 'permanent-missable' &&
        spell.recovery !== 'world-cutoff'
      ) {
        return false;
      }
      if (recommendedOnly && !spell.recommended) return false;
      if (!q) return true;
      return spellHaystacks.get(spell.id)?.includes(q) ?? false;
    });
  }, [
    activeTab,
    coreSchool,
    controlReflectOnly,
    missableOnly,
    recommendedOnly,
    deferredQuery,
    spellHaystacks,
  ]);

  const filteredSpells = useMemo(
    () =>
      remainingOnly
        ? baseFilteredSpells.filter((spell) => !checked[spell.id])
        : baseFilteredSpells,
    [baseFilteredSpells, remainingOnly, checked],
  );

  const visibleTowns = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return TOWN_SHOPS.filter((shop) => {
      if (regionFilter !== 'all' && shop.region !== regionFilter) return false;
      if (selectedTownId !== 'all' && shop.id !== selectedTownId) return false;
      if (!q) return true;
      return townHaystacks.get(shop.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, regionFilter, selectedTownId, townHaystacks]);

  return (
    <div className="space-y-6">
      {/* Header Window */}
      <section className="ff5-window overflow-hidden">
        <div className="ff5-window-header px-3.5 py-4 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
                Magic, 30 Blue Magic, 8 Songs ({MAGIC_SPELLS.length}) &amp; {TOWN_SHOPS.length}{' '}
                Shops
              </h1>
              <p className="text-xs text-emerald-100 sm:text-sm">
                All {counts.whiteTotal} White, {counts.blackTotal} Black, {counts.timeTotal} Time,{' '}
                {counts.summonTotal} Summons, {counts.blueTotal} Blue Magic, {counts.songTotal} Bard
                Songs, and every Pixel Remaster town shop, including the hidden shops in Phantom Village.
              </p>
            </div>
            <div className="rounded bg-black/30 px-3 py-1.5 text-right font-mono text-xs text-emerald-100">
              <div className="text-sm font-bold text-white">
                {counts.totalDone} / {MAGIC_SPELLS.length} Learned
              </div>
              <div>
                Blue {counts.blueDone}/{counts.blueTotal} · Songs {counts.songDone}/
                {counts.songTotal}
              </div>
            </div>
          </div>

          <div
            className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-amber-200/25 pt-3"
            role="tablist"
            aria-label="Magic schools, Blue Magic, Bard Songs, and Town Shops"
          >
            {MAGIC_TABS.map((tab, idx) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`ff5-magic-tab-${tab.id}`}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`ff5-magic-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleSelectTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`ff5-rail-btn text-xs ${selected ? 'ff5-rail-btn-active' : ''}`}
                >
                  {tab.id === 'core' && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.id === 'blue' && <Flame className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.id === 'songs' && <Music className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.id === 'shops' && <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>
                    {tab.id === 'shops' ? `${TOWN_SHOPS.length} Town Shops` : tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {/* Context Callout */}
          <div className="ff5-panel-muted space-y-1.5 p-3.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="font-display text-sm text-ink">
                {activeTab === 'blue'
                  ? 'Zero Permanently Missable Blue Magic in Pixel Remaster (30/30)'
                  : activeTab === 'songs'
                    ? '3 Missable Bard Songs (Istory, Lix & the Library of the Ancients)'
                    : 'Missable Summons & Phantom Village Hidden Magic/Armor Vendors'}
              </strong>
              <span className="font-mono font-bold text-drake">
                W {counts.whiteDone}/{counts.whiteTotal} · B {counts.blackDone}/{counts.blackTotal}{' '}
                · T {counts.timeDone}/{counts.timeTotal} · S {counts.summonDone}/
                {counts.summonTotal}
              </span>
            </div>
            <p className="leading-relaxed text-ink-secondary">
              {activeTab === 'blue' ? (
                <>
                  You can still learn every Blue Magic spell in World 3 or the final area. Let the
                  enemy hit a Blue Mage or a character with <strong className="text-ink">Learning</strong>{' '}
                  with the spell, then win. You can learn up to 8 spells in one battle. Use Control
                  on <strong className="text-ink">Stingray (#203)</strong> near Phoenix Tower to cast{' '}
                  <strong className="text-ink">Mighty Guard</strong> on your party.
                </>
              ) : activeTab === 'songs' ? (
                <>
                  All 8 Bard Songs cost <span className="font-mono">0 MP</span>. Grab{' '}
                  <strong className="text-ink">Romeo&apos;s Ballad</strong> (Istory) and{' '}
                  <strong className="text-ink">Alluring Air</strong> (Lix) before leaving World 1,
                  and <strong className="text-ink">Mana&apos;s Paean</strong> on the Library roof in
                  World 3 before Tablet #1! <strong className="text-ink">Sinewy Etude</strong>{' '}
                  unlocks at 7 Pianos and <strong className="text-ink">Hero&apos;s Rime</strong> at
                  all 8.
                </>
              ) : (
                <>
                  <strong className="text-ink">Shiva</strong> (Castle Walse, World 1),{' '}
                  <strong className="text-ink">Catoblepas</strong> (World 2 underwater cave forest),
                  and <strong className="text-ink">Carbuncle</strong> (World 2 final citadel 10F)
                  are <strong className="text-ink">permanently missable summons</strong>! Remember
                  to <em>use</em> boss-dropped summon items from the menu.
                  {platform === 'gba-advance'
                    ? ' (GBA Advance also adds Necromancer Dark Arts inside the Sealed Temple.)'
                    : ''}
                </>
              )}
            </p>
          </div>

          <progress
            className="ff5-progress ff5-progress-drake"
            value={counts.totalDone}
            max={Math.max(MAGIC_SPELLS.length, 1)}
            aria-label="Magic, Blue Magic, and Bard Songs tracked"
          />

          {/* Search & Tab-Specific Filters */}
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
                placeholder={
                  activeTab === 'core'
                    ? 'Search Curaga, Hastega, Quick, Bahamut, Shiva, Catoblepas, Carbuncle, Flare...'
                    : activeTab === 'blue'
                      ? 'Search Mighty Guard, White Wind, Level 5 Death, Dark Spark, Control, Stingray...'
                      : activeTab === 'songs'
                        ? "Search Romeo's Ballad, Requiem, Hero's Rime, Swift Song, Mana's Paean..."
                        : 'Search town, Phantom Village, Hermes Sandals, Coral Ring, Flame Ring, Quick, Elixir...'
                }
                className="ff5-input pl-9"
                aria-label="Filter spells, Blue Magic, songs, or town shops"
              />
            </div>

            {activeTab === 'core' && (
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter core spells by school"
              >
                {(
                  [
                    ['all', 'All Core (69)'],
                    ['white', `White (${counts.whiteTotal})`],
                    ['black', `Black (${counts.blackTotal})`],
                    ['time', `Time (${counts.timeTotal})`],
                    ['summon', `Summons (${counts.summonTotal})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={coreSchool === key}
                    onClick={() => setCoreSchool(key)}
                    className={`ff5-btn px-2.5 py-1.5 text-xs ${coreSchool === key ? 'ff5-btn-viridian' : ''}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'blue' && (
              <button
                type="button"
                aria-pressed={controlReflectOnly}
                onClick={() => setControlReflectOnly((prev) => !prev)}
                className={`ff5-btn px-2.5 py-1.5 text-xs ${controlReflectOnly ? 'ff5-btn-primary' : ''}`}
              >
                <span>Control / Reflect Required</span>
              </button>
            )}

            {activeTab !== 'shops' ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {activeTab !== 'blue' && (
                  <button
                    type="button"
                    aria-pressed={missableOnly}
                    onClick={() => setMissableOnly((prev) => !prev)}
                    className={`ff5-btn px-2.5 py-1.5 text-xs ${missableOnly ? 'ff5-btn-danger' : ''}`}
                  >
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Missable</span>
                  </button>
                )}
                <button
                  type="button"
                  aria-pressed={recommendedOnly}
                  onClick={() => setRecommendedOnly((prev) => !prev)}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${recommendedOnly ? 'ff5-btn-primary' : ''}`}
                >
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Core Picks</span>
                </button>
                <button
                  type="button"
                  aria-pressed={remainingOnly}
                  onClick={() => setRemainingOnly((prev) => !prev)}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${remainingOnly ? 'ff5-btn-primary' : ''}`}
                >
                  <span>Remaining</span>
                </button>
              </div>
            ) : (
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter town shops by region"
              >
                <button
                  type="button"
                  aria-pressed={regionFilter === 'all' && selectedTownId === 'all'}
                  onClick={() => {
                    setRegionFilter('all');
                    setSelectedTownId('all');
                  }}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${
                    regionFilter === 'all' && selectedTownId === 'all' ? 'ff5-btn-viridian' : ''
                  }`}
                >
                  All Regions
                </button>
                {SHOP_REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    aria-pressed={regionFilter === region}
                    onClick={() => {
                      setSelectedTownId('all');
                      setRegionFilter(region);
                    }}
                    className={`ff5-btn px-2.5 py-1.5 text-xs ${regionFilter === region ? 'ff5-btn-viridian' : ''}`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* All Towns + toggle-to-'all' pills */}
          {activeTab === 'shops' && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Jump to town shop">
              <button
                type="button"
                aria-pressed={selectedTownId === 'all'}
                onClick={() => setSelectedTownId('all')}
                className={`ff5-btn px-2.5 py-1 text-xs ${selectedTownId === 'all' ? 'ff5-btn-primary' : ''}`}
              >
                All Towns
              </button>
              {TOWN_SHOPS.map((shop) => (
                <button
                  key={shop.id}
                  type="button"
                  aria-pressed={selectedTownId === shop.id}
                  onClick={() => {
                    setRegionFilter('all');
                    setSelectedTownId((prev) => (prev === shop.id ? 'all' : shop.id));
                  }}
                  className={`ff5-btn px-2.5 py-1 text-xs ${selectedTownId === shop.id ? 'ff5-btn-primary' : ''}`}
                >
                  <span>{resolveSpoilerText(shop.town, shop.spoilerTown, spoilerSafe, false)}</span>
                  {shop.isMissable && (
                    <span className="rounded bg-amber-300 px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-950">
                      Cutoff
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Active Tab Panel */}
      {activeTab !== 'shops' ? (
        <div
          id={`ff5-magic-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`ff5-magic-tab-${activeTab}`}
          className="grid gap-3 md:grid-cols-2"
        >
          {filteredSpells.length === 0 ? (
            <div className="ff5-window col-span-full p-8 text-center">
              <Sparkles className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
              <p className="mt-2 font-display text-base font-bold text-ink">
                No spells, Blue Magic, or songs match your filter.
              </p>
            </div>
          ) : (
            filteredSpells.map((spell) => (
              <SpellCard
                key={spell.id}
                spell={spell}
                isChecked={Boolean(checked[spell.id])}
                isFocused={focusedId === spell.id}
                spoilerSafe={spoilerSafe}
                onToggle={onToggleChecked}
              />
            ))
          )}
        </div>
      ) : (
        <div
          id="ff5-magic-panel-shops"
          role="tabpanel"
          aria-labelledby="ff5-magic-tab-shops"
          className="space-y-4"
        >
          {visibleTowns.length === 0 ? (
            <div className="ff5-window p-8 text-center">
              <ShoppingBag className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
              <p className="mt-2 font-display text-base font-bold text-ink">
                No town shops match your filter.
              </p>
            </div>
          ) : (
            visibleTowns.map((shop) => (
              <article
                key={shop.id}
                id={shop.id}
                className={`ff5-window overflow-hidden scroll-mt-32 sm:scroll-mt-24 ${
                  focusedId === shop.id ? 'ff5-target-highlight' : ''
                }`}
              >
                <div className="ff5-window-header flex flex-wrap items-center justify-between gap-2 px-3.5 py-3 sm:px-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Coins className="h-4 w-4 text-amber-200" aria-hidden="true" />
                    <h2 className="font-display text-base font-bold text-white">
                      <SpoilerText
                        safeText={shop.town}
                        spoilerText={shop.spoilerTown}
                        spoilerSafe={spoilerSafe}
                      />
                    </h2>
                    <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-[11px] text-emerald-100">
                      World {shop.world}
                    </span>
                    {shop.isMissable && (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-300 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        <span>Cutoff Shop</span>
                      </span>
                    )}
                  </div>
                  <span className="rounded-full bg-black/30 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-200">
                    {shop.region}
                  </span>
                </div>

                <div className="space-y-3 p-4 sm:p-5">
                  {shop.availabilityNote && (
                    <p
                      className={`rounded-md px-3 py-2 text-xs font-medium ${
                        shop.isMissable
                          ? 'ff5-ponr-banner'
                          : 'ff5-drake-banner text-ink-secondary'
                      }`}
                    >
                      <strong className="text-ink">Availability:</strong> {shop.availabilityNote}
                    </p>
                  )}

                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                    {(
                      [
                        ['Weapons', shop.weapons],
                        ['Armor & Acc.', shop.armor],
                        ['Items', shop.items],
                      ] as const
                    ).map(([title, list]) => (
                      <div key={`${shop.id}-${title}`} className="ff5-panel space-y-2 p-3">
                        <h3 className="border-b ff5-divider pb-1 font-display text-xs font-bold uppercase tracking-wider text-drake">
                          {title}
                        </h3>
                        {list.length === 0 ? (
                          <p className="text-xs text-ink-muted">Not stocked here.</p>
                        ) : (
                          <ul className="space-y-1.5 text-xs">
                            {list.map((entry) => (
                              <li
                                key={`${shop.id}-${title}-${entry.name}`}
                                className="flex items-start justify-between gap-2"
                              >
                                <span className="min-w-0 text-ink">
                                  <span className="font-medium">{entry.name}</span>
                                  {entry.note && (
                                    <span className="block text-[11px] text-ink-muted">
                                      {entry.note}
                                    </span>
                                  )}
                                </span>
                                <span className="shrink-0 font-mono font-semibold text-crystal">
                                  {US_NUMBER.format(entry.cost)}G
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}

                    <div className="ff5-panel space-y-2 p-3">
                      <h3 className="border-b ff5-divider pb-1 font-display text-xs font-bold uppercase tracking-wider text-drake">
                        Magic
                      </h3>
                      {shop.magic.length === 0 ? (
                        <p className="text-xs text-ink-muted">Not stocked here.</p>
                      ) : (
                        <ul className="space-y-1.5 text-xs">
                          {shop.magic.map((entry) => (
                            <li
                              key={`${shop.id}-magic-${entry.name}`}
                              className="flex items-start justify-between gap-2"
                            >
                              <span className="min-w-0 text-ink">
                                <span className="font-medium">{entry.name}</span>
                                <span className="block text-[11px] text-ink-muted">
                                  {entry.school}
                                </span>
                              </span>
                              <span className="shrink-0 font-mono font-semibold text-crystal">
                                {US_NUMBER.format(entry.cost)}G
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
