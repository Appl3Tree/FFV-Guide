import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Info,
  Music,
  Package,
  Search,
  Sparkles,
  Swords,
  Wand2,
} from 'lucide-react';
import { BESTIARY_SPOILER_NAMES, BESTIARY_SUMMARY_ROWS } from '../../data/bestiaryMeta';
import {
  CHEST_LOCATIONS,
  CHICKEN_VS_BRAVE,
  PIANOS,
  SEALED_WEAPONS,
  TABLETS_GUIDE,
} from '../../data/chestsAndCollectibles';
import {
  TOTAL_CHESTS,
  TOTAL_HIDDEN_ITEMS,
  TOTAL_MISSABLE_CHESTS,
  TOTAL_MISSABLE_HIDDEN,
} from '../../data/walkthrough';
import { getScrollBehavior } from '../../lib/scroll';
import { resolveSpoilerText } from '../../lib/spoiler';
import type {
  ChestLocation,
  ItemCatalogCategory,
  ItemEncyclopediaEntry,
  SealedWeaponEntry,
} from '../../types/guide';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { SpoilerText } from '../ui/SpoilerText';

type CollectiblesTab = 'chests' | 'weapons' | 'pianos' | 'items';

interface ChestsAndCollectiblesViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  highlightId?: string | null;
  highlightNonce?: number;
  onToggleChecked: (id: string, value?: boolean) => void;
  onJumpToStep: (stepId: string) => void;
  onJumpToBestiary: (bestiaryNo: string) => void;
}

const COLLECTIBLES_TABS: readonly { id: CollectiblesTab; label: string }[] = [
  { id: 'chests', label: `${TOTAL_CHESTS} Chests & ${TOTAL_HIDDEN_ITEMS} Hidden` },
  { id: 'weapons', label: '12 Sealed Weapons & Tablets' },
  { id: 'pianos', label: '8 Pianos' },
  { id: 'items', label: 'Items & Equipment' },
];

const CATEGORY_LABELS: Record<ItemCatalogCategory, string> = {
  weapon: 'Weapons',
  armor: 'Armor',
  accessory: 'Accessories',
  consumable: 'Consumables',
  'key-item': 'Key Items',
};

const CATEGORY_PILL_CLASS: Record<ItemCatalogCategory, string> = {
  weapon: 'school-song',
  armor: 'school-black',
  accessory: 'school-time',
  consumable: 'school-summon',
  'key-item': 'school-white',
};

const TIER_PILL_CLASS: Record<SealedWeaponEntry['tier'], string> = {
  S: 'school-white',
  A: 'school-summon',
  B: 'school-time',
  C: 'crystal-starter',
};

const BESTIARY_META_BY_NO: Readonly<Record<string, { id: string; name: string }>> =
  Object.fromEntries(BESTIARY_SUMMARY_ROWS.map(([no, id, name]) => [no, { id, name }]));

function worldBadgeLabel(world: 1 | 2 | 3 | 4, spoilerSafe: boolean): string {
  if (world === 1) return 'World 1';
  if (world === 2) return spoilerSafe ? 'World 2' : "World 2 (Galuf's)";
  if (world === 3) return spoilerSafe ? 'World 3' : 'Merged World';
  return spoilerSafe ? 'Final Domain' : 'Interdimensional Rift';
}

interface ChestLocationCardProps {
  loc: ChestLocation;
  isChecked: boolean;
  isFocused: boolean;
  spoilerSafe: boolean;
  onToggle: (id: string) => void;
  onJumpToStep: (stepId: string) => void;
}

const ChestLocationCard = memo(function ChestLocationCard({
  loc,
  isChecked,
  isFocused,
  spoilerSafe,
  onToggle,
  onJumpToStep,
}: ChestLocationCardProps) {
  const countTags: string[] = [];
  if (loc.chestCount > 0) countTags.push(`${loc.chestCount} Chests`);
  if (loc.hiddenItemCount > 0) countTags.push(`${loc.hiddenItemCount} Hidden`);

  return (
    <article
      id={loc.id}
      className={`ff5-window flex flex-col gap-2.5 p-4 scroll-mt-32 sm:scroll-mt-24 ${
        isFocused ? 'ff5-target-highlight' : ''
      }`}
    >
      <CheckBoxRow
        id={`chk-${loc.id}`}
        checked={isChecked}
        onToggle={() => onToggle(loc.id)}
        monoTag={countTags.join(' · ')}
        label={resolveSpoilerText(loc.name, loc.spoilerName, spoilerSafe, false)}
        badge={
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-teal-950/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-secondary dark:bg-emerald-300/15 dark:text-emerald-200">
              {worldBadgeLabel(loc.world, spoilerSafe)}
            </span>
            <RecoveryBadge status={loc.recovery} compact />
            {loc.missableChestCount > 0 && (
              <span className="rounded bg-amber-300 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                {loc.missableChestCount}m ch
              </span>
            )}
            {loc.missableHiddenCount > 0 && (
              <span className="rounded bg-rose-400 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                {loc.missableHiddenCount}m hid
              </span>
            )}
          </span>
        }
      />

      <div className="space-y-1.5 px-1 text-xs">
        <p className="text-ink-secondary">
          <strong className="text-ink">Notable Loot:</strong> {loc.notableLoot.join(', ')}
        </p>
        <p className="leading-relaxed text-ink-muted">{loc.notes}</p>
      </div>

      <div className="mt-auto border-t ff5-divider pt-2.5">
        <button
          type="button"
          onClick={() => onJumpToStep(loc.walkthroughStepId)}
          className="ff5-btn px-2.5 py-1 text-xs"
        >
          <span>Open Walkthrough Stop</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
});

interface EncyclopediaItemCardProps {
  item: ItemEncyclopediaEntry;
  isFocused: boolean;
  spoilerSafe: boolean;
  onJumpToBestiary: (no: string) => void;
}

const EncyclopediaItemCard = memo(function EncyclopediaItemCard({
  item,
  isFocused,
  spoilerSafe,
  onJumpToBestiary,
}: EncyclopediaItemCardProps) {
  return (
    <article
      id={item.id}
      className={`ff5-window flex flex-col gap-2.5 p-4 scroll-mt-32 sm:scroll-mt-24 ${
        isFocused ? 'ff5-target-highlight' : ''
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h2 className="font-display text-base font-bold text-ink">
              <SpoilerText
                safeText={item.name}
                spoilerText={item.spoilerName}
                spoilerSafe={spoilerSafe}
              />
            </h2>
            <span className={`ff5-pill ${CATEGORY_PILL_CLASS[item.category]}`}>
              {item.subCategory}
            </span>
            {item.battleCastSpell && (
              <span className="ff5-pill school-white">
                <Wand2 className="h-3 w-3" aria-hidden="true" />
                <span>Casts: {item.battleCastSpell}</span>
              </span>
            )}
            <RecoveryBadge status={item.recovery} compact />
          </div>
          <p className="font-mono text-xs font-semibold text-drake">{item.stats}</p>
        </div>
        <span className="shrink-0 rounded bg-teal-950/10 px-2 py-0.5 font-mono text-xs font-bold text-crystal dark:bg-emerald-300/15">
          {item.cost}
        </span>
      </div>

      <p className="text-xs leading-relaxed text-ink-secondary">{item.effect}</p>

      <div className="mt-auto space-y-1.5 border-t ff5-divider pt-2.5 text-xs">
        <p className="text-ink-secondary">
          <strong className="text-ink">Sources:</strong> {item.sources}
        </p>
        {item.droppedByNos.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <strong className="text-ink">Dropped / Stolen From:</strong>
            {item.droppedByNos.map((rawNo) => {
              const no = rawNo.replace(/^#/, '').padStart(3, '0');
              const meta = BESTIARY_META_BY_NO[no];
              const label = meta
                ? resolveSpoilerText(
                    meta.name,
                    BESTIARY_SPOILER_NAMES[meta.id],
                    spoilerSafe,
                    false,
                  )
                : `Monster #${no}`;
              return (
                <button
                  key={`${item.id}-drop-${no}`}
                  type="button"
                  onClick={() => onJumpToBestiary(no)}
                  className="inline-flex min-h-6 items-center gap-1 rounded border border-teal-700/45 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-ink hover:bg-emerald-500/25 dark:border-amber-300/45 dark:text-emerald-100"
                  title={`Inspect Bestiary entry #${no}`}
                >
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  <span>
                    #{no} {label}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
});

export function ChestsAndCollectiblesView({
  checked,
  spoilerSafe,
  highlightId,
  highlightNonce = 0,
  onToggleChecked,
  onJumpToStep,
  onJumpToBestiary,
}: ChestsAndCollectiblesViewProps) {
  const [activeTab, setActiveTab] = useState<CollectiblesTab>('chests');
  const [query, setQuery] = useState('');
  const [worldFilter, setWorldFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [missableOnly, setMissableOnly] = useState(false);
  const [hiddenOnly, setHiddenOnly] = useState(false);
  const [remainingOnly, setRemainingOnly] = useState(false);
  const [weaponTierFilter, setWeaponTierFilter] = useState<'all' | SealedWeaponEntry['tier']>(
    'all',
  );
  const [itemCategory, setItemCategory] = useState<'all' | ItemCatalogCategory>('all');
  const [subCategoryFilter, setSubCategoryFilter] = useState<string>('all');
  const [battleUsableOnly, setBattleUsableOnly] = useState(false);
  const [dropsOnly, setDropsOnly] = useState(false);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [itemsCatalog, setItemsCatalog] = useState<readonly ItemEncyclopediaEntry[] | null>(null);
  const [itemsLoading, setItemsLoading] = useState(false);
  const itemsRequestedRef = useRef(false);
  const deferredQuery = useDeferredValue(query);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const ensureItemsLoaded = useCallback(() => {
    if (itemsCatalog || itemsRequestedRef.current) return;
    itemsRequestedRef.current = true;
    setItemsLoading(true);
    void import('../../data/itemsEncyclopedia')
      .then((mod) => {
        setItemsCatalog(mod.ITEMS_ENCYCLOPEDIA);
      })
      .catch(() => {
        itemsRequestedRef.current = false;
      })
      .finally(() => {
        setItemsLoading(false);
      });
  }, [itemsCatalog]);

  const lastConsumedNonceRef = useRef(-1);
  const pendingItemHighlightRef = useRef<{ id: string; nonce: number } | null>(null);
  const jumpTimerRef = useRef<number | null>(null);

  function handleSelectTab(nextTab: CollectiblesTab) {
    lastConsumedNonceRef.current = highlightNonce;
    pendingItemHighlightRef.current = null;
    if (jumpTimerRef.current !== null) {
      window.clearTimeout(jumpTimerRef.current);
      jumpTimerRef.current = null;
    }
    setActiveTab(nextTab);
    setFocusedId(null);
    if (nextTab === 'items') {
      ensureItemsLoaded();
    }
  }

  useEffect(() => {
    if (!highlightId || highlightNonce === lastConsumedNonceRef.current) return;
    pendingItemHighlightRef.current = null;

    if (highlightId === 'missable-chests' || highlightId === 'chests-tracker') {
      lastConsumedNonceRef.current = highlightNonce;
      setActiveTab('chests');
      setQuery('');
      setWorldFilter('all');
      setMissableOnly(highlightId === 'missable-chests');
      setHiddenOnly(false);
      setRemainingOnly(false);
      setFocusedId(null);
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      return;
    }

    if (highlightId === 'hidden-items' || highlightId === 'hidden-items-tracker') {
      lastConsumedNonceRef.current = highlightNonce;
      setActiveTab('chests');
      setQuery('');
      setWorldFilter('all');
      setMissableOnly(false);
      setHiddenOnly(true);
      setRemainingOnly(false);
      setFocusedId(null);
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      return;
    }

    if (highlightId === 'pianos' || highlightId === 'pianos-tracker') {
      lastConsumedNonceRef.current = highlightNonce;
      setActiveTab('pianos');
      setQuery('');
      setFocusedId(null);
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      return;
    }

    const matchedPiano = PIANOS.find((p) => p.id === highlightId);
    if (matchedPiano) {
      setActiveTab('pianos');
      setQuery('');
      setFocusedId(matchedPiano.id);
      const timerId = window.setTimeout(() => {
        jumpTimerRef.current = null;
        lastConsumedNonceRef.current = highlightNonce;
        document.getElementById(matchedPiano.id)?.scrollIntoView({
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

    if (
      highlightId === 'sealed-weapons' ||
      highlightId === 'sealed-weapons-tracker' ||
      highlightId === 'tablets-guide' ||
      highlightId === 'chicken-vs-brave'
    ) {
      setActiveTab('weapons');
      setWeaponTierFilter('all');
      setFocusedId(highlightId === 'chicken-vs-brave' ? 'chicken-vs-brave' : null);
      const timerId = window.setTimeout(() => {
        jumpTimerRef.current = null;
        lastConsumedNonceRef.current = highlightNonce;
        if (highlightId === 'chicken-vs-brave') {
          document.getElementById('chicken-vs-brave')?.scrollIntoView({
            behavior: getScrollBehavior(),
            block: 'start',
          });
        } else {
          window.scrollTo({ top: 0, behavior: getScrollBehavior() });
        }
      }, 45);
      jumpTimerRef.current = timerId;
      return () => {
        window.clearTimeout(timerId);
        if (jumpTimerRef.current === timerId) {
          jumpTimerRef.current = null;
        }
      };
    }

    const matchedWeapon = SEALED_WEAPONS.find((w) => w.id === highlightId);
    const matchedTablet = TABLETS_GUIDE.find((t) => t.id === highlightId);
    if (matchedWeapon || matchedTablet) {
      const targetId = (matchedWeapon ?? matchedTablet)?.id ?? highlightId;
      setActiveTab('weapons');
      setWeaponTierFilter('all');
      setFocusedId(targetId);
      const timerId = window.setTimeout(() => {
        jumpTimerRef.current = null;
        lastConsumedNonceRef.current = highlightNonce;
        document.getElementById(targetId)?.scrollIntoView({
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

    const matchedChest = CHEST_LOCATIONS.find((loc) => loc.id === highlightId);
    if (matchedChest) {
      setActiveTab('chests');
      setQuery('');
      setWorldFilter('all');
      setMissableOnly(false);
      setHiddenOnly(false);
      setRemainingOnly(false);
      setFocusedId(matchedChest.id);
      const timerId = window.setTimeout(() => {
        jumpTimerRef.current = null;
        lastConsumedNonceRef.current = highlightNonce;
        document.getElementById(matchedChest.id)?.scrollIntoView({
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

    if (highlightId === 'battle-usable-weapons') {
      lastConsumedNonceRef.current = highlightNonce;
      setActiveTab('items');
      setQuery('');
      setItemCategory('weapon');
      setSubCategoryFilter('all');
      setBattleUsableOnly(true);
      setDropsOnly(false);
      setMissableOnly(false);
      setFocusedId(null);
      ensureItemsLoaded();
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      return;
    }

    // Otherwise lazy-load Items Encyclopedia and focus item when loaded
    lastConsumedNonceRef.current = highlightNonce;
    pendingItemHighlightRef.current = { id: highlightId, nonce: highlightNonce };
    setActiveTab('items');
    ensureItemsLoaded();
  }, [highlightId, highlightNonce, ensureItemsLoaded]);

  useEffect(() => {
    const pending = pendingItemHighlightRef.current;
    if (!pending || !itemsCatalog || pending.id === 'battle-usable-weapons') return;

    const lower = pending.id.toLowerCase();
    const matchedItem =
      itemsCatalog.find((item) => item.id === pending.id) ??
      itemsCatalog.find(
        (item) =>
          item.name.toLowerCase() === lower || item.spoilerName?.toLowerCase() === lower,
      );
    if (!matchedItem) {
      pendingItemHighlightRef.current = null;
      return;
    }

    setActiveTab('items');
    setItemCategory(matchedItem.category);
    setSubCategoryFilter('all');
    setBattleUsableOnly(false);
    setDropsOnly(false);
    setMissableOnly(false);
    setQuery('');
    setFocusedId(matchedItem.id);
    const timerId = window.setTimeout(() => {
      jumpTimerRef.current = null;
      pendingItemHighlightRef.current = null;
      document.getElementById(matchedItem.id)?.scrollIntoView({
        behavior: getScrollBehavior(),
        block: 'center',
      });
    }, 50);
    jumpTimerRef.current = timerId;
    return () => {
      window.clearTimeout(timerId);
      if (jumpTimerRef.current === timerId) {
        jumpTimerRef.current = null;
      }
    };
  }, [highlightNonce, itemsCatalog]);

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % COLLECTIBLES_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + COLLECTIBLES_TABS.length) % COLLECTIBLES_TABS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = COLLECTIBLES_TABS.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = COLLECTIBLES_TABS[nextIdx];
    if (target) {
      handleSelectTab(target.id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const totals = useMemo(() => {
    const totalChests = CHEST_LOCATIONS.reduce((sum, l) => sum + l.chestCount, 0);
    const doneChests = CHEST_LOCATIONS.reduce(
      (sum, l) => sum + (checked[l.id] ? l.chestCount : 0),
      0,
    );
    const totalMissableChests = CHEST_LOCATIONS.reduce(
      (sum, l) => sum + l.missableChestCount,
      0,
    );
    const doneMissableChests = CHEST_LOCATIONS.reduce(
      (sum, l) => sum + (checked[l.id] ? l.missableChestCount : 0),
      0,
    );
    const totalHidden = CHEST_LOCATIONS.reduce((sum, l) => sum + l.hiddenItemCount, 0);
    const doneHidden = CHEST_LOCATIONS.reduce(
      (sum, l) => sum + (checked[l.id] ? l.hiddenItemCount : 0),
      0,
    );
    const totalMissableHidden = CHEST_LOCATIONS.reduce(
      (sum, l) => sum + l.missableHiddenCount,
      0,
    );
    const doneMissableHidden = CHEST_LOCATIONS.reduce(
      (sum, l) => sum + (checked[l.id] ? l.missableHiddenCount : 0),
      0,
    );
    const locationsDone = CHEST_LOCATIONS.filter((l) => Boolean(checked[l.id])).length;
    const weaponsDone = SEALED_WEAPONS.filter((w) => Boolean(checked[w.id])).length;
    const pianosDone = PIANOS.filter((p) => Boolean(checked[p.id])).length;
    return {
      totalChests,
      doneChests,
      totalMissableChests,
      doneMissableChests,
      totalHidden,
      doneHidden,
      totalMissableHidden,
      doneMissableHidden,
      locationsDone,
      weaponsDone,
      pianosDone,
    };
  }, [checked]);

  const locationHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const loc of CHEST_LOCATIONS) {
      const displayName = resolveSpoilerText(loc.name, loc.spoilerName, spoilerSafe, false);
      map.set(
        loc.id,
        `${displayName} world ${loc.world} ${loc.notes} ${loc.notableLoot.join(' ')}`.toLowerCase(),
      );
    }
    return map;
  }, [spoilerSafe]);

  const encyclopediaHaystacks = useMemo(() => {
    const map = new Map<string, string>();
    if (!itemsCatalog) return map;
    for (const item of itemsCatalog) {
      const dropperText = item.droppedByNos
        .map((rawNo) => {
          const no = rawNo.replace(/^#/, '').padStart(3, '0');
          const meta = BESTIARY_META_BY_NO[no];
          if (!meta) return `#${no} ${no}`;
          const name = resolveSpoilerText(
            meta.name,
            BESTIARY_SPOILER_NAMES[meta.id],
            spoilerSafe,
            false,
          );
          return `#${no} ${no} ${name}`;
        })
        .join(' ');
      const searchableName = spoilerSafe
        ? item.name
        : `${item.name} ${item.spoilerName ?? ''}`;
      map.set(
        item.id,
        `${searchableName} ${item.category} ${item.subCategory} ${item.stats} ${item.cost} ${item.effect} ${item.sources} ${item.battleCastSpell ? `battle-usable casts ${item.battleCastSpell}` : ''} ${dropperText}`.toLowerCase(),
      );
    }
    return map;
  }, [itemsCatalog, spoilerSafe]);

  const baseFilteredLocations = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return CHEST_LOCATIONS.filter((loc) => {
      if (worldFilter !== 'all' && loc.world !== worldFilter) return false;
      if (missableOnly && loc.missableChestCount === 0 && loc.missableHiddenCount === 0) {
        return false;
      }
      if (hiddenOnly && loc.hiddenItemCount === 0) return false;
      if (!q) return true;
      return locationHaystacks.get(loc.id)?.includes(q) ?? false;
    });
  }, [deferredQuery, worldFilter, missableOnly, hiddenOnly, locationHaystacks]);

  const filteredLocations = useMemo(
    () =>
      remainingOnly
        ? baseFilteredLocations.filter((loc) => !checked[loc.id])
        : baseFilteredLocations,
    [baseFilteredLocations, remainingOnly, checked],
  );

  const visibleWeapons = useMemo(
    () =>
      weaponTierFilter === 'all'
        ? SEALED_WEAPONS
        : SEALED_WEAPONS.filter((w) => w.tier === weaponTierFilter),
    [weaponTierFilter],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<ItemCatalogCategory, number> = {
      weapon: 0,
      armor: 0,
      accessory: 0,
      consumable: 0,
      'key-item': 0,
    };
    if (!itemsCatalog) return counts;
    for (const item of itemsCatalog) {
      counts[item.category] += 1;
    }
    return counts;
  }, [itemsCatalog]);

  const activeCategoryItems = useMemo(() => {
    if (!itemsCatalog) return [];
    return itemCategory === 'all'
      ? itemsCatalog
      : itemsCatalog.filter((item) => item.category === itemCategory);
  }, [itemsCatalog, itemCategory]);

  const subCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of activeCategoryItems) {
      counts.set(item.subCategory, (counts.get(item.subCategory) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [activeCategoryItems]);

  const battleUsableCount = useMemo(
    () => activeCategoryItems.filter((item) => Boolean(item.battleCastSpell)).length,
    [activeCategoryItems],
  );

  const filteredEncyclopediaItems = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return activeCategoryItems.filter((item) => {
      if (subCategoryFilter !== 'all' && item.subCategory !== subCategoryFilter) return false;
      if (battleUsableOnly && !item.battleCastSpell) return false;
      if (dropsOnly && item.droppedByNos.length === 0) return false;
      if (
        missableOnly &&
        item.recovery !== 'permanent-missable' &&
        item.recovery !== 'world-cutoff'
      ) {
        return false;
      }
      if (!q) return true;
      return encyclopediaHaystacks.get(item.id)?.includes(q) ?? false;
    });
  }, [
    activeCategoryItems,
    deferredQuery,
    subCategoryFilter,
    battleUsableOnly,
    dropsOnly,
    missableOnly,
    encyclopediaHaystacks,
  ]);

  return (
    <div className="space-y-6">
      {/* Header & 4-Tab Roving Tablist */}
      <section className="ff5-window overflow-hidden">
        <div className="ff5-window-header px-3.5 py-4 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
                {TOTAL_CHESTS} Chests, {TOTAL_HIDDEN_ITEMS} Hidden, 12 Weapons &amp; 8 Pianos
              </h1>
              <p className="text-xs text-emerald-100 sm:text-sm">
                Complete Pixel Remaster treasure ledger ({TOTAL_MISSABLE_CHESTS} missable chests ·{' '}
                {TOTAL_MISSABLE_HIDDEN} missable hidden), Kuza Castle 12 Sealed Weapons, Chicken vs.
                Brave Blade, 8 Pianos &amp; lazy-loaded Equipment Catalog.
              </p>
            </div>
            <div className="rounded bg-black/30 px-3 py-1.5 text-right font-mono text-xs text-emerald-100">
              <div className="text-sm font-bold text-white">
                {totals.doneChests}/{totals.totalChests} Chests · {totals.doneHidden}/
                {totals.totalHidden} Hidden
              </div>
              <div>
                Weapons {totals.weaponsDone}/{SEALED_WEAPONS.length} · Pianos {totals.pianosDone}/
                {PIANOS.length}
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Chests, Sealed Weapons, Pianos, and Items Encyclopedia"
            className="mt-4 flex flex-wrap gap-1.5 border-t border-amber-200/25 pt-3"
          >
            {COLLECTIBLES_TABS.map((tab, idx) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`ff5-col-tab-${tab.id}`}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`ff5-col-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleSelectTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`ff5-rail-btn text-xs ${selected ? 'ff5-rail-btn-active' : ''}`}
                >
                  {tab.id === 'chests' && <Package className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.id === 'weapons' && <Swords className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.id === 'pianos' && <Music className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.id === 'items' && <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>
                    {tab.id === 'items' && itemsCatalog
                      ? `Items & Equipment (${itemsCatalog.length})`
                      : tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab-Specific Summary & Filter Bar */}
        <div className="space-y-3 p-4 sm:p-5">
          {activeTab === 'chests' && (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="ff5-panel space-y-1 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-ink-secondary">Canonical PR Chests</span>
                    <span className="font-mono font-bold text-ink">
                      {totals.doneChests} / {totals.totalChests}
                    </span>
                  </div>
                  <progress
                    className="ff5-progress ff5-progress-drake"
                    value={totals.doneChests}
                    max={Math.max(totals.totalChests, 1)}
                    aria-label="Canonical chests opened"
                  />
                </div>
                <div className="ff5-panel space-y-1 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 font-semibold text-ink-secondary">
                      <Sparkles className="h-3.5 w-3.5 text-drake" aria-hidden="true" />
                      <span>Item Detector Hidden</span>
                    </span>
                    <span className="font-mono font-bold text-ink">
                      {totals.doneHidden} / {totals.totalHidden}
                    </span>
                  </div>
                  <progress
                    className="ff5-progress ff5-progress-crystal"
                    value={totals.doneHidden}
                    max={Math.max(totals.totalHidden, 1)}
                    aria-label="Hidden items obtained"
                  />
                </div>
                <div className="ff5-panel space-y-1 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 font-semibold text-rose-800 dark:text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Missables ({TOTAL_MISSABLE_CHESTS} ch / {TOTAL_MISSABLE_HIDDEN} hid)</span>
                    </span>
                    <span className="font-mono font-bold text-ink">
                      {totals.doneMissableChests}/{totals.totalMissableChests} ch ·{' '}
                      {totals.doneMissableHidden}/{totals.totalMissableHidden} hid
                    </span>
                  </div>
                  <progress
                    className="ff5-progress ff5-progress-crimson"
                    value={totals.doneMissableChests + totals.doneMissableHidden}
                    max={Math.max(totals.totalMissableChests + totals.totalMissableHidden, 1)}
                    aria-label="Missable chests and hidden items cleared"
                  />
                </div>
              </div>

              {/* Steam 225/226/227 vs SNES 252 Reconciliation Note */}
              <div className="ff5-drake-banner flex items-start gap-2.5 rounded-lg p-3 text-xs">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal-800 dark:text-amber-200"
                  aria-hidden="true"
                />
                <p className="leading-relaxed text-ink-secondary">
                  <strong className="text-ink">
                    215 Canonical Chests vs. Steam (225/226/227) &amp; SNES (252) Explained:
                  </strong>{' '}
                  FF V Pixel Remaster tracks <strong className="text-ink">215 physical chests</strong>{' '}
                  (<span className="font-mono">Legendary Treasure Hunter</span>) separately from{' '}
                  <strong className="text-ink">56 hidden items</strong> (
                  <span className="font-mono">Item Detector</span>). Steam&apos;s raw internal
                  counter reads <span className="font-mono">225–227</span> because it double-counts
                  11 Forest of Moore chests, counts a Ship Graveyard crate (+1), and excludes Lone
                  Wolf&apos;s stealable Tycoon/Jachol chests—while SNES/Mr. Clio&apos;s{' '}
                  <span className="font-mono">252</span> combines chests and hidden items together
                  (GBA = <span className="font-mono">335</span>). Don&apos;t skip the{' '}
                  <strong className="text-ink">11F Empty Chest</strong> in World 2&apos;s final
                  citadel—it counts!
                </p>
              </div>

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
                    placeholder="Search Karnak, Ronka, Barrier Tower, Moore, Fork Tower, Ribbon, Elixir..."
                    className="ff5-input pl-9"
                    aria-label="Search chest and hidden item locations"
                  />
                </div>

                <div
                  className="flex flex-wrap items-center gap-1"
                  role="group"
                  aria-label="Filter locations by World"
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
                      onClick={() => setWorldFilter(w)}
                      className={`ff5-btn px-2.5 py-1.5 text-xs ${worldFilter === w ? 'ff5-btn-viridian' : ''}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  aria-pressed={missableOnly}
                  onClick={() => setMissableOnly((prev) => !prev)}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${missableOnly ? 'ff5-btn-danger' : ''}`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Missable ({TOTAL_MISSABLE_CHESTS}/{TOTAL_MISSABLE_HIDDEN})</span>
                </button>

                <button
                  type="button"
                  aria-pressed={hiddenOnly}
                  onClick={() => setHiddenOnly((prev) => !prev)}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${hiddenOnly ? 'ff5-btn-primary' : ''}`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Has Hidden ({TOTAL_HIDDEN_ITEMS})</span>
                </button>

                <button
                  type="button"
                  aria-pressed={remainingOnly}
                  onClick={() => setRemainingOnly((prev) => !prev)}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${remainingOnly ? 'ff5-btn-primary' : ''}`}
                >
                  <span>Remaining Only</span>
                </button>
              </div>
            </>
          )}

          {activeTab === 'weapons' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    Kuza Castle 12 Sealed Weapons &amp; 4 Tablets (Fabled Weapons Trophy)
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Each Tablet unseals 3 weapons of your choice. Prioritize S-Tier Masamune (first
                    turn + Haste) &amp; Wizard&apos;s/Magus Rod (+50% to 6 elements) on Tablet #1.
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-drake">
                  {totals.weaponsDone} / {SEALED_WEAPONS.length} unsealed
                </span>
              </div>
              <progress
                className="ff5-progress ff5-progress-crystal"
                value={totals.weaponsDone}
                max={Math.max(SEALED_WEAPONS.length, 1)}
                aria-label="12 Sealed Weapons unsealed"
              />
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter Sealed Weapons by tier"
              >
                {(['all', 'S', 'A', 'B', 'C'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    aria-pressed={weaponTierFilter === tier}
                    onClick={() => setWeaponTierFilter(tier)}
                    className={`ff5-btn px-2.5 py-1 text-xs ${weaponTierFilter === tier ? 'ff5-btn-viridian' : ''}`}
                  >
                    {tier === 'all' ? 'All Tiers (12)' : `Tier ${tier}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pianos' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-sm font-bold text-ink">
                  All 8 Pianos — Piano Maestro Trophy, Sinewy Etude (7) &amp; Hero&apos;s Rime (8)
                </p>
                <span className="font-mono text-xs font-bold text-drake">
                  {totals.pianosDone} / {PIANOS.length} played
                </span>
              </div>
              <progress
                className="ff5-progress ff5-progress-crystal"
                value={totals.pianosDone}
                max={Math.max(PIANOS.length, 1)}
                aria-label="8 Pianos played"
              />
              <div className="ff5-drake-banner flex items-start gap-2.5 rounded-lg p-3 text-xs">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal-800 dark:text-amber-200"
                  aria-hidden="true"
                />
                <p className="leading-relaxed text-ink-secondary">
                  <strong className="text-ink">Tule Piano Myth Correction:</strong> Despite older
                  trophy-page text claiming Tule&apos;s Piano is World 1-only,{' '}
                  <strong className="text-ink">Tule IS fully revisitable in World 3</strong>. None
                  of the 8 Pianos are permanently missable—play Crescent&apos;s piano again and speak
                  to the Minstrel after #8 to receive <strong className="text-ink">Hero&apos;s Rime</strong>{' '}
                  and pop <span className="font-mono">Piano Maestro</span>!
                </p>
              </div>
            </div>
          )}

          {activeTab === 'items' && (
            <div className="space-y-3">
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
                    placeholder="Search Masamune, Genji, Ribbon, Hermes Sandals, Coral Ring, Rod, Elixir, or dropper..."
                    className="ff5-input pl-9"
                    aria-label="Search Pixel Remaster Items and Equipment Encyclopedia"
                  />
                </div>

                {battleUsableCount > 0 && (
                  <button
                    type="button"
                    aria-pressed={battleUsableOnly}
                    onClick={() => setBattleUsableOnly((prev) => !prev)}
                    className={`ff5-btn px-2.5 py-1.5 text-xs ${battleUsableOnly ? 'ff5-btn-primary' : ''}`}
                  >
                    <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Battle-Usable ({battleUsableCount})</span>
                  </button>
                )}

                <button
                  type="button"
                  aria-pressed={dropsOnly}
                  onClick={() => setDropsOnly((prev) => !prev)}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${dropsOnly ? 'ff5-btn-primary' : ''}`}
                >
                  <span>Enemy Drops / Steals</span>
                </button>

                <button
                  type="button"
                  aria-pressed={missableOnly}
                  onClick={() => setMissableOnly((prev) => !prev)}
                  className={`ff5-btn px-2.5 py-1.5 text-xs ${missableOnly ? 'ff5-btn-danger' : ''}`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Missable / Cutoff</span>
                </button>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5 border-t ff5-divider pt-2.5"
                role="group"
                aria-label="Filter encyclopedia by item category"
              >
                <button
                  type="button"
                  aria-pressed={itemCategory === 'all'}
                  onClick={() => {
                    setItemCategory('all');
                    setSubCategoryFilter('all');
                  }}
                  className={`ff5-btn px-2.5 py-1 text-xs ${itemCategory === 'all' ? 'ff5-btn-viridian' : ''}`}
                >
                  All ({itemsCatalog?.length ?? 0})
                </button>
                {(
                  ['weapon', 'armor', 'accessory', 'consumable', 'key-item'] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={itemCategory === cat}
                    onClick={() => {
                      setItemCategory(cat);
                      setSubCategoryFilter('all');
                    }}
                    className={`ff5-btn px-2.5 py-1 text-xs ${itemCategory === cat ? 'ff5-btn-viridian' : ''}`}
                  >
                    {CATEGORY_LABELS[cat]} ({categoryCounts[cat]})
                  </button>
                ))}
              </div>

              {subCategories.length > 1 && (
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="group"
                  aria-label="Filter by equipment subcategory"
                >
                  <button
                    type="button"
                    aria-pressed={subCategoryFilter === 'all'}
                    onClick={() => setSubCategoryFilter('all')}
                    className={`ff5-btn px-2 py-0.5 text-xs ${subCategoryFilter === 'all' ? 'ff5-btn-primary' : ''}`}
                  >
                    All Types
                  </button>
                  {subCategories.map((sub) => (
                    <button
                      key={sub.name}
                      type="button"
                      aria-pressed={subCategoryFilter === sub.name}
                      onClick={() =>
                        setSubCategoryFilter((prev) => (prev === sub.name ? 'all' : sub.name))
                      }
                      className={`ff5-btn px-2 py-0.5 text-xs ${subCategoryFilter === sub.name ? 'ff5-btn-primary' : ''}`}
                    >
                      {sub.name} ({sub.count})
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Panel 1: 215 Chests & 56 Hidden */}
      {activeTab === 'chests' && (
        <div
          id="ff5-col-panel-chests"
          role="tabpanel"
          aria-labelledby="ff5-col-tab-chests"
          className="space-y-3"
        >
          {filteredLocations.length === 0 ? (
            <div className="ff5-window p-8 text-center">
              <Package className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
              <p className="mt-2 font-display text-base font-bold text-ink">
                No chest or hidden-item locations match your filter.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredLocations.map((loc) => (
                <ChestLocationCard
                  key={loc.id}
                  loc={loc}
                  isChecked={Boolean(checked[loc.id])}
                  isFocused={focusedId === loc.id}
                  spoilerSafe={spoilerSafe}
                  onToggle={onToggleChecked}
                  onJumpToStep={onJumpToStep}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Panel 2: 12 Sealed Weapons & 4 Tablets + Chicken vs. Brave Blade */}
      {activeTab === 'weapons' && (
        <div
          id="ff5-col-panel-weapons"
          role="tabpanel"
          aria-labelledby="ff5-col-tab-weapons"
          className="space-y-6"
        >
          {/* 4 Tablets Order Guide */}
          <section className="ff5-window p-4 sm:p-5" aria-label="4 World 3 Tablets guide">
            <h2 className="mb-3 font-display text-base font-bold text-ink">
              The 4 World 3 Tablets (Unseal 3 Weapons Each at Kuza Castle)
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {TABLETS_GUIDE.map((tablet) => (
                <article
                  key={tablet.id}
                  id={tablet.id}
                  className={`ff5-panel flex flex-col gap-2 p-3 text-xs scroll-mt-32 sm:scroll-mt-24 ${
                    focusedId === tablet.id ? 'ff5-target-highlight' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-drake">
                      TABLET #{tablet.order} · {tablet.element}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-ink">{tablet.location}</p>
                  <p className="leading-relaxed text-ink-secondary">{tablet.unlocksNote}</p>
                  {tablet.warning && (
                    <p className="rounded border border-rose-700/45 bg-rose-700/10 px-2 py-1 font-semibold text-rose-950 dark:border-rose-400/45 dark:bg-rose-500/20 dark:text-rose-100">
                      {tablet.warning}
                    </p>
                  )}
                  <div className="mt-auto pt-1">
                    <button
                      type="button"
                      onClick={() => onJumpToStep(tablet.walkthroughStepId)}
                      className="ff5-btn w-full py-1 text-xs"
                    >
                      <span>Walkthrough Stop</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 12 Sealed Weapons Grid */}
          <section className="grid gap-3 md:grid-cols-2" aria-label="12 Kuza Castle Sealed Weapons">
            {visibleWeapons.map((weapon) => (
              <article
                key={weapon.id}
                id={weapon.id}
                className={`ff5-window flex flex-col gap-2 p-4 scroll-mt-32 sm:scroll-mt-24 ${
                  focusedId === weapon.id ? 'ff5-target-highlight' : ''
                }`}
              >
                <CheckBoxRow
                  id={`chk-${weapon.id}`}
                  checked={Boolean(checked[weapon.id])}
                  onToggle={() => onToggleChecked(weapon.id)}
                  monoTag={`ATK ${weapon.atk}`}
                  label={weapon.name}
                  badge={
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <span className={`ff5-pill ${TIER_PILL_CLASS[weapon.tier]}`}>
                        Tier {weapon.tier}
                      </span>
                      <span className="rounded bg-teal-950/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-secondary dark:bg-emerald-300/15 dark:text-emerald-200">
                        {weapon.weaponType}
                      </span>
                    </span>
                  }
                  subtitle={
                    <span className="mt-1 block space-y-1">
                      <span className="block text-ink-secondary">{weapon.effect}</span>
                      <span className="block text-ink-muted">
                        <strong className="text-ink">Priority:</strong> {weapon.priorityNote}
                      </span>
                    </span>
                  }
                />
              </article>
            ))}
          </section>

          {/* Chicken Knife vs. Brave Blade PR v1.0.7 Comparison */}
          <section
            id="chicken-vs-brave"
            className={`ff5-window overflow-hidden scroll-mt-32 sm:scroll-mt-24 ${
              focusedId === 'chicken-vs-brave' ? 'ff5-target-highlight' : ''
            }`}
            aria-label="Chicken Knife versus Brave Blade comparison"
          >
            <div className="ff5-window-header px-3.5 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                Chicken Knife vs. Brave Blade — Exact PR Formulas &amp; v1.0.7 Patch
              </h2>
              <p className="mt-0.5 text-xs text-emerald-100">
                {CHICKEN_VS_BRAVE.location} · {CHICKEN_VS_BRAVE.treasureTrophyImpact}
              </p>
            </div>
            <div className="space-y-4 p-4 text-xs sm:p-5">
              <div className="grid gap-3 md:grid-cols-2">
                <div className="ff5-panel space-y-2 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-ink">
                      {CHICKEN_VS_BRAVE.chickenKnife.name}
                    </h3>
                    <span className="ff5-pill school-summon">Recommended (99% Runs)</span>
                  </div>
                  <p className="font-mono font-semibold text-drake">
                    {CHICKEN_VS_BRAVE.chickenKnife.weaponType} · Max ATK{' '}
                    {CHICKEN_VS_BRAVE.chickenKnife.maxAtk} ·{' '}
                    {CHICKEN_VS_BRAVE.chickenKnife.statBonus}
                  </p>
                  <p className="ff5-panel-muted p-2 font-mono text-[11px] text-ink">
                    {CHICKEN_VS_BRAVE.chickenKnife.formula}
                  </p>
                  <p className="leading-relaxed text-ink-secondary">
                    {CHICKEN_VS_BRAVE.chickenKnife.prSpecialNote}
                  </p>
                </div>

                <div className="ff5-panel space-y-2 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-ink">
                      {CHICKEN_VS_BRAVE.braveBlade.name}
                    </h3>
                    <span className="ff5-pill school-white">PR v1.0.7 Recoverable</span>
                  </div>
                  <p className="font-mono font-semibold text-crystal">
                    {CHICKEN_VS_BRAVE.braveBlade.weaponType} · Base ATK{' '}
                    {CHICKEN_VS_BRAVE.braveBlade.baseAtk} · {CHICKEN_VS_BRAVE.braveBlade.statBonus}
                  </p>
                  <p className="ff5-panel-muted p-2 font-mono text-[11px] text-ink">
                    {CHICKEN_VS_BRAVE.braveBlade.formula}
                  </p>
                  <p className="leading-relaxed text-ink-secondary">
                    {CHICKEN_VS_BRAVE.braveBlade.prPatchNote}
                  </p>
                </div>
              </div>
              <p className="ff5-drake-banner rounded-md p-3 leading-relaxed text-ink-secondary">
                <strong className="text-ink">Verdict:</strong> {CHICKEN_VS_BRAVE.recommendation}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* Panel 3: 8 Pianos */}
      {activeTab === 'pianos' && (
        <div
          id="ff5-col-panel-pianos"
          role="tabpanel"
          aria-labelledby="ff5-col-tab-pianos"
          className="grid gap-3 md:grid-cols-2"
        >
          {PIANOS.map((piano) => (
            <article
              key={piano.id}
              id={piano.id}
              className={`ff5-window p-4 scroll-mt-32 sm:scroll-mt-24 ${
                focusedId === piano.id ? 'ff5-target-highlight' : ''
              }`}
            >
              <CheckBoxRow
                id={`chk-${piano.id}`}
                checked={Boolean(checked[piano.id])}
                onToggle={() => onToggleChecked(piano.id)}
                monoTag={`PIANO #${piano.order}`}
                label={piano.town}
                badge={
                  <span className="ff5-pill recovery-revisitable">{piano.worldsAccessible}</span>
                }
                subtitle={
                  <span className="mt-1 block space-y-1">
                    <span className="block text-ink-secondary">
                      <strong className="text-ink">Exact Spot:</strong> {piano.exactSpot}
                    </span>
                    <span className="block text-ink-muted">{piano.rewardNote}</span>
                  </span>
                }
              />
            </article>
          ))}
        </div>
      )}

      {/* Panel 4: Lazy-Loaded Items & Equipment Encyclopedia */}
      {activeTab === 'items' && (
        <div
          id="ff5-col-panel-items"
          role="tabpanel"
          aria-labelledby="ff5-col-tab-items"
          className="space-y-3"
        >
          {itemsLoading && !itemsCatalog ? (
            <div className="ff5-window p-8 text-center font-mono text-xs text-ink-muted">
              Loading Pixel Remaster Items &amp; Equipment Encyclopedia…
            </div>
          ) : filteredEncyclopediaItems.length === 0 ? (
            <div className="ff5-window p-8 text-center">
              <Package className="mx-auto h-7 w-7 text-ink-muted" aria-hidden="true" />
              <p className="mt-2 font-display text-base font-bold text-ink">
                No items or equipment match your filter.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredEncyclopediaItems.map((item) => (
                <EncyclopediaItemCard
                  key={item.id}
                  item={item}
                  isFocused={focusedId === item.id}
                  spoilerSafe={spoilerSafe}
                  onJumpToBestiary={onJumpToBestiary}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
