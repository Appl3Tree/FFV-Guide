import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CompanionState, PreCutoffGate } from '../src/types/guide';
import { evaluateGate, PLAYSTYLE_META } from '../src/data/progressIds';
import {
  COMPANION_KEY,
  COMPANION_STORAGE_KEY,
  DEFAULT_COMPANION,
  isPlaystyleMode,
  loadCompanionState,
  subscribeCompanion,
  updateCompanion,
} from '../src/lib/companionStorage';
import { hasRedactedSpoiler, resolveSpoilerText } from '../src/lib/spoiler';
import {
  createDefaultState,
  loadLocalState,
  saveLocalState,
  STORAGE_KEY,
} from '../src/lib/storage';

class MemoryStorage implements Storage {
  private readonly store = new Map<string, string>();

  get length(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }

  getItem(key: string): string | null {
    return this.store.has(key) ? (this.store.get(key) ?? null) : null;
  }

  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }

  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }
}

interface MockWindow {
  localStorage: Storage;
  addEventListener: (
    type: string,
    listener: (event: StorageEvent) => void,
  ) => void;
  removeEventListener: (
    type: string,
    listener: (event: StorageEvent) => void,
  ) => void;
  dispatchStorageEvent: (key: string | null) => void;
  storageListenerCount: () => number;
}

let originalWindowDescriptor: PropertyDescriptor | undefined;
let mockStorage: MemoryStorage;
let mockWindow: MockWindow;

function createMockWindow(
  storageOrGetter: Storage | (() => Storage),
): MockWindow {
  const storageListeners = new Set<(event: StorageEvent) => void>();

  const win: Record<string, unknown> = {
    addEventListener(type: string, listener: (event: StorageEvent) => void) {
      if (type === 'storage') {
        storageListeners.add(listener);
      }
    },
    removeEventListener(
      type: string,
      listener: (event: StorageEvent) => void,
    ) {
      if (type === 'storage') {
        storageListeners.delete(listener);
      }
    },
    dispatchStorageEvent(key: string | null) {
      const event = { key } as StorageEvent;
      for (const listener of [...storageListeners]) {
        listener(event);
      }
    },
    storageListenerCount() {
      return storageListeners.size;
    },
  };

  if (typeof storageOrGetter === 'function') {
    Object.defineProperty(win, 'localStorage', {
      configurable: true,
      get: storageOrGetter,
    });
  } else {
    Object.defineProperty(win, 'localStorage', {
      configurable: true,
      value: storageOrGetter,
    });
  }

  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    writable: true,
    value: win,
  });

  return win as unknown as MockWindow;
}

describe('FF V companion storage isolation, sanitization, error resilience, and cross-tab sync', () => {
  beforeEach(() => {
    originalWindowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      'window',
    );
    mockStorage = new MemoryStorage();
    mockWindow = createMockWindow(mockStorage);
    const resetUnsub = subscribeCompanion(() => {});
    mockWindow.dispatchStorageEvent(null);
    resetUnsub();
  });

  afterEach(() => {
    if (originalWindowDescriptor) {
      Object.defineProperty(globalThis, 'window', originalWindowDescriptor);
    } else {
      Reflect.deleteProperty(globalThis, 'window');
    }
  });

  it('uses ff-guides:companion:ff5 and validates playstyle modes strictly', () => {
    expect(COMPANION_STORAGE_KEY).toBe('ff-guides:companion:ff5');
    expect(COMPANION_KEY).toBe(COMPANION_STORAGE_KEY);
    expect(DEFAULT_COMPANION).toEqual({
      playstyle: '100%',
      focusMode: false,
      currentLabel: '',
      nextCutoff: '',
      updatedAt: 0,
    });
    expect(Object.keys(PLAYSTYLE_META).sort()).toEqual([
      '100%',
      'platinum',
      'story',
    ]);

    expect(isPlaystyleMode('story')).toBe(true);
    expect(isPlaystyleMode('platinum')).toBe(true);
    expect(isPlaystyleMode('100%')).toBe(true);
    expect(isPlaystyleMode('casual')).toBe(false);
    expect(isPlaystyleMode('')).toBe(false);
    expect(isPlaystyleMode(null)).toBe(false);
    expect(isPlaystyleMode('__proto__')).toBe(false);
  });

  it('maintains strict cloud-sync isolation between ff-guides:companion:ff5 and ff5Guide.state.v2', () => {
    updateCompanion({
      playstyle: 'platinum',
      focusMode: true,
      currentLabel: 'World 1 · Karnak Castle Escape',
      nextCutoff: 'Karnak Castle 15 chests & Iron Claw before 10-minute timer expires',
    });

    expect(mockStorage.getItem(COMPANION_STORAGE_KEY)).not.toBeNull();
    expect(mockStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(mockStorage.getItem(`${STORAGE_KEY}:guest`)).toBeNull();
    expect(loadLocalState(null)).toEqual(createDefaultState());

    saveLocalState(
      {
        ...createDefaultState(),
        checked: { 'step-01': true },
        notes: 'Progress save',
        updatedAt: 1234,
      },
      null,
    );

    const companion = loadCompanionState();
    expect(companion.playstyle).toBe('platinum');
    expect(companion.focusMode).toBe(true);
    expect(companion.currentLabel).toBe('World 1 · Karnak Castle Escape');
  });

  it('strips C0, C1 & BiDi characters and enforces a 120-char cap on currentLabel and nextCutoff', () => {
    const updated = updateCompanion({
      currentLabel: `  \u0000\u001b\u009BWorld 2\n\t · Castle\u202E Exdeath ${'A'.repeat(160)}  `,
      nextCutoff: `\u0007Before\r\n Castle Exdeath 11F\u007F\u009D Cutoff ${'B'.repeat(160)}`,
    });

    const hasControlOrBidi = (text: string): boolean =>
      Array.from(text).some((ch) => {
        const code = ch.charCodeAt(0);
        return (
          code <= 0x1f || (code >= 0x7f && code <= 0x9f) || code === 0x202e
        );
      });

    expect(updated.currentLabel.length).toBe(120);
    expect(
      updated.currentLabel.startsWith('World 2 · Castle Exdeath '),
    ).toBe(true);
    expect(hasControlOrBidi(updated.currentLabel)).toBe(false);

    expect(updated.nextCutoff.length).toBe(120);
    expect(
      updated.nextCutoff.startsWith('Before Castle Exdeath 11F Cutoff '),
    ).toBe(true);
    expect(hasControlOrBidi(updated.nextCutoff)).toBe(false);

    // Surrogate pair right at the 120-char boundary is not split.
    const pairBound = updateCompanion({
      currentLabel: `${'Z'.repeat(119)}\uD83D\uDD25`,
    });
    expect(pairBound.currentLabel.length).toBe(119);
  });

  it('falls back safely when window.localStorage getter throws or contains corrupt data', () => {
    mockStorage.setItem(COMPANION_STORAGE_KEY, 'not-valid-json{{{');
    expect(loadCompanionState()).toEqual(DEFAULT_COMPANION);

    const throwingWin = createMockWindow(() => {
      throw new Error('SecurityError: localStorage blocked');
    });
    expect(throwingWin.storageListenerCount()).toBe(0);

    const listener = vi.fn();
    const unsub = subscribeCompanion(listener);

    expect(() => loadCompanionState()).not.toThrow();
    expect(loadCompanionState()).toEqual(DEFAULT_COMPANION);

    const updated = updateCompanion({
      playstyle: 'story',
      focusMode: true,
      currentLabel: 'Wind Shrine',
    });
    expect(updated.playstyle).toBe('story');
    expect(updated.focusMode).toBe(true);
    expect(loadCompanionState().playstyle).toBe('story');
    expect(listener).toHaveBeenCalledTimes(1);

    unsub();
  });

  it('propagates cross-tab storage events for ff-guides:companion:ff5 and cleans up listeners', () => {
    const listener = vi.fn();
    const unsub = subscribeCompanion(listener);

    expect(mockWindow.storageListenerCount()).toBe(1);

    // Unrelated storage key must NOT trigger companion subscribers.
    mockWindow.dispatchStorageEvent(`${STORAGE_KEY}:guest`);
    expect(listener).toHaveBeenCalledTimes(0);

    // Matching companion key triggers reload.
    mockStorage.setItem(
      COMPANION_STORAGE_KEY,
      JSON.stringify({
        playstyle: 'story',
        focusMode: true,
        currentLabel: 'Barrier Tower',
        nextCutoff: 'Castle Exdeath 11F empty chest & Genji Helm',
        updatedAt: 4242,
      }),
    );
    mockWindow.dispatchStorageEvent(COMPANION_STORAGE_KEY);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(loadCompanionState()).toEqual({
      playstyle: 'story',
      focusMode: true,
      currentLabel: 'Barrier Tower',
      nextCutoff: 'Castle Exdeath 11F empty chest & Genji Helm',
      updatedAt: 4242,
    });

    // Storage clear (key === null) also notifies subscribers.
    mockStorage.clear();
    mockWindow.dispatchStorageEvent(null);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(loadCompanionState()).toEqual(DEFAULT_COMPANION);

    unsub();
    expect(mockWindow.storageListenerCount()).toBe(0);
    mockWindow.dispatchStorageEvent(COMPANION_STORAGE_KEY);
    expect(listener).toHaveBeenCalledTimes(2);
  });
});

describe('FF V evaluateGate playstyle and permanent-PONR enforcement', () => {
  const permanentPonrGate: PreCutoffGate = {
    id: 'gate-castle-exdeath-w2',
    title: 'Castle Exdeath — World 2 Permanent Point of No Return',
    warning:
      'Defeating the boss at the summit merges the worlds and permanently locks World 2 dungeons, the 11F empty chest, and the Genji Helm steal.',
    recovery: 'permanent-missable',
    isPermanentPonr: true,
    requiredCheckIds: [
      'chest-castle-exdeath',
      'pickup-genji-helm',
      'bestiary-274',
      'bestiary-274', // duplicate id should be deduplicated cleanly
    ],
  };

  const advisoryGate: PreCutoffGate = {
    id: 'gate-pre-rift-prep',
    title: 'Pre-Rift Blue Magic Sweep',
    warning: 'Check any remaining Blue Magic before entering the final dungeon.',
    recovery: 'world-cutoff',
    isPermanentPonr: false,
    requiredCheckIds: ['spell-blue-aero', 'spell-blue-goblin-punch'],
  };

  it('returns safe empty evaluation for missing or empty gates', () => {
    expect(evaluateGate(undefined, '100%', {})).toEqual({
      remainingIds: [],
      completedIds: [],
      totalCount: 0,
      isSafe: true,
      enforced: false,
    });
    expect(
      evaluateGate(
        { ...permanentPonrGate, requiredCheckIds: [] },
        '100%',
        {},
      ),
    ).toEqual({
      remainingIds: [],
      completedIds: [],
      totalCount: 0,
      isSafe: true,
      enforced: false,
    });
  });

  it('enforces permanent PONR gates across ALL playstyles (story, platinum, 100%) and deduplicates IDs', () => {
    for (const mode of ['story', 'platinum', '100%'] as const) {
      const partial = evaluateGate(permanentPonrGate, mode, {
        'chest-castle-exdeath': true,
      });
      expect(partial).toEqual({
        remainingIds: ['pickup-genji-helm', 'bestiary-274'],
        completedIds: ['chest-castle-exdeath'],
        totalCount: 3,
        isSafe: false,
        enforced: true,
      });

      const cleared = evaluateGate(permanentPonrGate, mode, {
        'chest-castle-exdeath': true,
        'pickup-genji-helm': true,
        'bestiary-274': true,
      });
      expect(cleared).toEqual({
        remainingIds: [],
        completedIds: [
          'chest-castle-exdeath',
          'pickup-genji-helm',
          'bestiary-274',
        ],
        totalCount: 3,
        isSafe: true,
        enforced: true,
      });
    }
  });

  it('keeps non-permanent advisory gates non-blocking in Story mode while enforcing them in Platinum and True 100%', () => {
    expect(evaluateGate(advisoryGate, 'story', {})).toEqual({
      remainingIds: [],
      completedIds: [],
      totalCount: 0,
      isSafe: true,
      enforced: false,
    });

    for (const mode of ['platinum', '100%'] as const) {
      const blocked = evaluateGate(advisoryGate, mode, {
        'spell-blue-aero': true,
      });
      expect(blocked).toEqual({
        remainingIds: ['spell-blue-goblin-punch'],
        completedIds: ['spell-blue-aero'],
        totalCount: 2,
        isSafe: false,
        enforced: true,
      });
    }
  });

  it('requires strict boolean true on checked entries and never treats truthy non-booleans as cleared', () => {
    const dirtyChecked = {
      'chest-castle-exdeath': 'yes' as unknown as boolean,
      'pickup-genji-helm': 1 as unknown as boolean,
      'bestiary-274': true,
    };
    const res = evaluateGate(permanentPonrGate, '100%', dirtyChecked);
    expect(res).toEqual({
      remainingIds: ['chest-castle-exdeath', 'pickup-genji-helm'],
      completedIds: ['bestiary-274'],
      totalCount: 3,
      isSafe: false,
      enforced: true,
    });
  });
});

describe('FF V spoiler text resolution and redaction checks', () => {
  it('resolves safeText vs spoilerText based on spoilerSafe and per-item revealed state', () => {
    expect(
      resolveSpoilerText('Final Rift Sovereign', 'Neo Exdeath', true, false),
    ).toBe('Final Rift Sovereign');
    expect(
      resolveSpoilerText('Final Rift Sovereign', 'Neo Exdeath', true, true),
    ).toBe('Neo Exdeath');
    expect(
      resolveSpoilerText('Final Rift Sovereign', 'Neo Exdeath', false, false),
    ).toBe('Neo Exdeath');
    expect(
      resolveSpoilerText('Final Rift Sovereign', 'Neo Exdeath', false, true),
    ).toBe('Neo Exdeath');
  });

  it('reports hasRedactedSpoiler accurately and ignores empty or identical spoilerText', () => {
    expect(
      hasRedactedSpoiler('Fifth Party Heir', 'Krile', true),
    ).toBe(true);
    expect(
      hasRedactedSpoiler('Fifth Party Heir', 'Krile', false),
    ).toBe(false);
    expect(hasRedactedSpoiler('Goblin', undefined, true)).toBe(false);
    expect(hasRedactedSpoiler('Goblin', '   ', true)).toBe(false);
    expect(hasRedactedSpoiler('Tycoon', 'Tycoon', true)).toBe(false);
    expect(resolveSpoilerText('Goblin', '   ', true, true)).toBe('Goblin');
  });
});

describe('Companion storage partial-patch preservation, timestamp hardening, and QuotaExceeded resilience', () => {
  beforeEach(() => {
    originalWindowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      'window',
    );
    mockStorage = new MemoryStorage();
    mockWindow = createMockWindow(mockStorage);
    const resetUnsub = subscribeCompanion(() => {});
    mockWindow.dispatchStorageEvent(null);
    resetUnsub();
  });

  afterEach(() => {
    if (originalWindowDescriptor) {
      Object.defineProperty(globalThis, 'window', originalWindowDescriptor);
    } else {
      Reflect.deleteProperty(globalThis, 'window');
    }
  });

  it('preserves untouched fields on partial updates and sanitizes malformed records and unbounded timestamps', () => {
    updateCompanion({
      playstyle: 'platinum',
      focusMode: true,
      currentLabel: 'World 2 · Barrier Tower',
      nextCutoff: 'Check Castle Exdeath 11F empty chest before final summit boss',
    });

    const patched = updateCompanion({ focusMode: false, updatedAt: 1e20 });
    expect(patched.playstyle).toBe('platinum');
    expect(patched.focusMode).toBe(false);
    expect(patched.currentLabel).toBe('World 2 · Barrier Tower');
    expect(patched.nextCutoff).toBe(
      'Check Castle Exdeath 11F empty chest before final summit boss',
    );
    expect(patched.updatedAt).toBeLessThanOrEqual(8_640_000_000_000_000);
    expect(patched.updatedAt).toBeGreaterThan(0);

    mockStorage.setItem(
      COMPANION_STORAGE_KEY,
      JSON.stringify({
        playstyle: 'invalid-mode',
        focusMode: true,
        currentLabel: 'Ancient Library',
        nextCutoff: 999,
        updatedAt: 1e20,
      }),
    );

    expect(loadCompanionState()).toEqual({
      playstyle: '100%',
      focusMode: true,
      currentLabel: 'Ancient Library',
      nextCutoff: '',
      updatedAt: 0,
    });
  });

  it('handles storage write quota errors gracefully without losing in-session state', () => {
    const quotaStorage: Storage = {
      get length() {
        return 0;
      },
      clear() {},
      getItem() {
        throw new Error('QuotaExceededError');
      },
      key() {
        return null;
      },
      removeItem() {},
      setItem() {
        throw new Error('QuotaExceededError');
      },
    };
    createMockWindow(quotaStorage);

    const listener = vi.fn();
    const unsub = subscribeCompanion(listener);

    const next = updateCompanion({
      playstyle: 'story',
      currentLabel: 'Interdimensional Rift',
    });
    expect(next.playstyle).toBe('story');
    expect(next.currentLabel).toBe('Interdimensional Rift');
    expect(loadCompanionState().currentLabel).toBe('Interdimensional Rift');
    expect(listener).toHaveBeenCalledTimes(1);

    unsub();
  });

  it('returns in-memory fallback when setItem throws QuotaExceededError while getItem returns stale pre-quota data', () => {
    // Seed pre-quota state in storage first (simulating real browser localStorage).
    updateCompanion({
      playstyle: '100%',
      focusMode: false,
      currentLabel: 'World 1 · Wind Shrine',
      nextCutoff: 'Karnak Castle 15 chests',
    });

    let quotaExceeded = true;
    const realBrowserQuotaStorage: Storage = {
      get length() {
        return mockStorage.length;
      },
      clear() {
        mockStorage.clear();
      },
      getItem(key: string) {
        // Real browsers keep returning stale pre-quota data from getItem!
        return mockStorage.getItem(key);
      },
      key(index: number) {
        return mockStorage.key(index);
      },
      removeItem(key: string) {
        mockStorage.removeItem(key);
      },
      setItem(key: string, value: string) {
        if (quotaExceeded) {
          throw new DOMException(
            'Setting the value exceeded the quota.',
            'QuotaExceededError',
          );
        }
        mockStorage.setItem(key, value);
      },
    };
    createMockWindow(realBrowserQuotaStorage);

    const observedFromListener: CompanionState[] = [];
    const unsub = subscribeCompanion(() => {
      observedFromListener.push(loadCompanionState());
    });

    const next = updateCompanion({
      playstyle: 'platinum',
      focusMode: true,
      currentLabel: 'World 1 · Karnak Castle Escape',
    });

    // Underlying storage still holds stale pre-quota JSON.
    expect(
      JSON.parse(mockStorage.getItem(COMPANION_STORAGE_KEY) ?? '{}'),
    ).toMatchObject({
      playstyle: '100%',
      focusMode: false,
      currentLabel: 'World 1 · Wind Shrine',
    });

    // loadCompanionState() MUST return the fallback state, never reverting to stale getItem().
    expect(next.playstyle).toBe('platinum');
    expect(next.focusMode).toBe(true);
    expect(loadCompanionState()).toEqual(next);
    expect(observedFromListener).toHaveLength(1);
    expect(observedFromListener[0]).toEqual(next);

    // Subsequent partial patches while still over quota build on fallbackState.
    const second = updateCompanion({
      currentLabel: 'World 3 · Fork Tower',
    });
    expect(second.playstyle).toBe('platinum');
    expect(second.focusMode).toBe(true);
    expect(loadCompanionState().currentLabel).toBe('World 3 · Fork Tower');

    // Once quota recovers, writes persist to storage and clear fallback cleanly.
    quotaExceeded = false;
    const recovered = updateCompanion({ focusMode: false });
    expect(recovered.focusMode).toBe(false);
    expect(
      JSON.parse(mockStorage.getItem(COMPANION_STORAGE_KEY) ?? '{}'),
    ).toMatchObject({
      focusMode: false,
    });
    expect(loadCompanionState().focusMode).toBe(false);

    unsub();
  });
});
