import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as gbaBonus from '../src/data/gbaBonus';
import * as gbaBonusMeta from '../src/data/gbaBonusMeta';
import { ALL_PROGRESS_IDS } from '../src/data/progressIds';
import { searchGuide } from '../src/lib/search';
import {
  ALLOWED_GBA_BONUS_IDS,
  clearGbaBonusChecked,
  GBA_BONUS_MAX_BYTES,
  GBA_BONUS_STORAGE_KEY,
  getGbaBonusStorageKey,
  loadGbaBonusChecked,
  sanitizeGbaBonusChecked,
  saveGbaBonusChecked,
} from '../src/lib/gbaBonusStorage';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

// Exact 18 protected spoiler terms enforced by scripts/audit-search.mjs
const PROTECTED_SPOILER_TERMS = [
  'Neo Exdeath',
  'Exdeath',
  'Krile',
  "Galuf's sacrifice",
  "Galuf's World",
  'Galuf’s World',
  'Galuf dies',
  'Interdimensional Rift',
  'Rift',
  'Halicarnassus',
  'Necrophobe',
  'Omega Badge',
  'Omega',
  'Shinryu',
  'Merged World',
  'Famed Mimic Gogo',
  'Gogo',
  'Enuo',
] as const;

const FORBIDDEN_COPY_PATTERNS: readonly [string, RegExp][] = [
  [
    'dev-jargon',
    /\b(?:canonical|hydration|telemetry|payload|monolith|PONRs?|scaffold|schema|schemaVersion|guideSlug|checksum|parity|audit|invariant|flagship|fenced|denominator|wire|wired|wiring|fallback|heuristic|spec|Firestore|localStorage|JSON|ROM[- ]verified|ROM|datamined|decompiled|GameFAQs|trackables?|offline-first|single-source|corroborated|uncited|placeholder|prototype-pollution|backwards-compatible)\b/gi,
  ],
  [
    'fancy-prose',
    /\b(?:dossiers?|matrix|taxonomy|sub-ledgers?|ledgers?|compendiums?|compendia|provenance|mitigation|traversal|stratagem|exhaustive|esoteric|arbiter|arbitration|cadence|verbatim|pernicious|monotonic|disambiguation|orthogonal|idempotent)\b/gi,
  ],
  [
    'obscure-acronym',
    /\b(?:BiS|QoL|CEV|JLV|WotL|TZA|TIC)\b|\bST(?=\s+(?:physical|magic|attack|hit|nuke|burst|damage|heal|counter|spell))|\bPR(?=\s+(?:chest|loot|drop|steal|version|edition|job|bestiary|trophy|achievement|only|fix|route|map|shop|spell|boss|stats|growth|exclusiv))/g,
  ],
];

const FAKE_AREA_NAMES = [
  'Realm of Ice',
  'Bridge of Fate',
  'Throne of the Damned',
  'Sanctum',
] as const;

function escapeRegex(term: string): string {
  return term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function collectStrings(
  value: unknown,
  pathPrefix: string,
  options: { skipSpoilerFields: boolean },
  out: { path: string; text: string }[] = [],
): { path: string; text: string }[] {
  if (typeof value === 'string') {
    out.push({ path: pathPrefix, text: value });
    return out;
  }
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      collectStrings(value[i], `${pathPrefix}[${i}]`, options, out);
    }
    return out;
  }
  if (typeof value === 'object' && value !== null) {
    for (const [key, nested] of Object.entries(value)) {
      if (options.skipSpoilerFields && key.startsWith('spoiler')) {
        continue;
      }
      out.push({ path: `${pathPrefix}.${key}(key)`, text: key });
      collectStrings(nested, `${pathPrefix}.${key}`, options, out);
    }
  }
  return out;
}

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

let originalWindowDescriptor: PropertyDescriptor | undefined;
let mockStorage: MemoryStorage;

function installMockWindow(storage: Storage | (() => Storage)): void {
  const mockWin: Record<string, unknown> = {};
  if (typeof storage === 'function') {
    Object.defineProperty(mockWin, 'localStorage', {
      configurable: true,
      get: storage,
    });
  } else {
    Object.defineProperty(mockWin, 'localStorage', {
      configurable: true,
      value: storage,
    });
  }

  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    writable: true,
    value: mockWin,
  });
}

describe('GBA Advance bonus postgame dataset integrity', () => {
  it('matches exact verified counts across every section', () => {
    expect(gbaBonus.GBA_BONUS_MILESTONES).toHaveLength(10);
    expect(gbaBonus.ALL_GBA_BONUS_CHECK_IDS).toHaveLength(10);
    expect(new Set(gbaBonus.ALL_GBA_BONUS_CHECK_IDS).size).toBe(10);

    expect(gbaBonus.GBA_EDITION_COMPARISON).toHaveLength(4);
    const prRow = gbaBonus.GBA_EDITION_COMPARISON.find(
      (row) => row.id === 'edition-pixel-remaster',
    );
    expect(prRow).toBeDefined();
    expect(prRow?.jobCount).toBe(22);
    expect(prRow?.hasBonusJobs).toBe(false);
    expect(prRow?.hasSealedTemple).toBe(false);
    expect(prRow?.hasCloister).toBe(false);

    expect(gbaBonus.SEALED_TEMPLE_UNLOCK.stages).toHaveLength(3);

    expect(gbaBonus.SEALED_TEMPLE_REGIONS).toHaveLength(11);
    const safeHubs = gbaBonus.SEALED_TEMPLE_REGIONS.filter((r) => r.isSafeHub);
    expect(safeHubs).toHaveLength(1);
    expect(safeHubs[0].name).toBe('Hall of Tranquility');

    expect(gbaBonus.SEALED_TEMPLE_EXCLUSIVE_GEAR.length).toBeGreaterThanOrEqual(20);
    const ultima = gbaBonus.SEALED_TEMPLE_EXCLUSIVE_GEAR.find(
      (g) => g.id === 'gear-ultima-weapon',
    );
    expect(ultima?.primaryStat).toContain('180');

    expect(gbaBonus.SEALED_TEMPLE_BOSSES).toHaveLength(7);
    expect(gbaBonus.SEALED_TEMPLE_BOSSES.map((b) => b.bestiaryNo)).toEqual([
      '#282',
      '#315',
      '#316',
      '#317–#320',
      '#321',
      '#322',
      '#323',
    ]);

    expect(gbaBonus.GBA_BONUS_JOB_GUIDES).toHaveLength(4);
    const abpTotalsByJob = Object.fromEntries(
      gbaBonus.GBA_BONUS_JOB_GUIDES.map((job) => {
        let running = 0;
        for (const lvl of job.levels) {
          running += lvl.abp;
          expect(lvl.cumulativeAbp).toBe(running);
        }
        expect(running).toBe(job.totalAbp);
        return [job.name, job.totalAbp];
      }),
    );
    expect(abpTotalsByJob).toEqual({
      Gladiator: 700,
      Cannoneer: 500,
      Oracle: 520,
      Necromancer: 750,
    });

    expect(gbaBonus.FINISHER_ODDS_TABLE).toHaveLength(5);
    expect(gbaBonus.FINISHER_CRYSTAL_ELEMENTS).toHaveLength(4);

    expect(gbaBonus.COMBINE_RECIPE_FAMILIES).toHaveLength(16);
    const recipeNames = new Set(
      gbaBonus.COMBINE_RECIPE_FAMILIES.flatMap((f) => [
        f.shotName,
        f.burstName,
        f.cannonName,
      ]),
    );
    expect(recipeNames.size).toBe(48);

    expect(gbaBonus.PREDICT_MP_DIGIT_TABLE).toHaveLength(10);
    expect(gbaBonus.PREDICT_MP_DIGIT_TABLE.map((d) => d.digit)).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
    expect(gbaBonus.CONDEMN_SPELLS).toHaveLength(8);

    expect(gbaBonus.DARK_ARTS_SPELLS).toHaveLength(10);
    for (const tier of [1, 2, 3, 4, 5] as const) {
      expect(
        gbaBonus.DARK_ARTS_SPELLS.filter((s) => s.tier === tier),
      ).toHaveLength(2);
    }

    expect(gbaBonus.CLOISTER_WAVES).toHaveLength(6);
    const allCloisterBosses = gbaBonus.CLOISTER_WAVES.flatMap((w) => {
      expect(w.bosses).toHaveLength(5);
      return w.bosses;
    });
    expect(allCloisterBosses).toHaveLength(30);
    expect(allCloisterBosses.map((b) => b.order)).toEqual(
      Array.from({ length: 30 }, (_, i) => i + 1),
    );
  });

  it('never mentions non-existent fake Sealed Temple region names', () => {
    const allText = [
      ...collectStrings(gbaBonus, 'gbaBonus', { skipSpoilerFields: false }),
      ...collectStrings(gbaBonusMeta, 'gbaBonusMeta', { skipSpoilerFields: false }),
    ]
      .map((entry) => entry.text)
      .join(' ');

    for (const fakeName of FAKE_AREA_NAMES) {
      expect(allText).not.toMatch(new RegExp(`\\b${escapeRegex(fakeName)}\\b`, 'i'));
    }
  });

  it('keeps 1:1 allowlist alignment and zero ID collisions with Pixel Remaster ALL_PROGRESS_IDS', () => {
    expect(ALL_PROGRESS_IDS).toHaveLength(599);
    expect(ALLOWED_GBA_BONUS_IDS.size).toBe(10);
    expect(new Set(gbaBonus.ALL_GBA_BONUS_CHECK_IDS)).toEqual(
      ALLOWED_GBA_BONUS_IDS,
    );

    const prIdSet = new Set(ALL_PROGRESS_IDS);
    for (const id of gbaBonus.ALL_GBA_BONUS_CHECK_IDS) {
      expect(prIdSet.has(id)).toBe(false);
    }
  });

  it('keeps gbaBonusMeta.ts completely decoupled from gbaBonus.ts with unique search docs', () => {
    const metaSource = fs.readFileSync(
      path.join(repoRoot, 'src/data/gbaBonusMeta.ts'),
      'utf8',
    );
    expect(metaSource).not.toMatch(/(?:from|import\s*\()\s*['"][^'"]*gbaBonus(?:\.ts)?['"]/);

    const seenIds = new Set<string>();
    const validTabs = new Set(['sealed-temple', 'superbosses', 'bonus-jobs', 'cloister']);
    for (const doc of gbaBonusMeta.GBA_BONUS_SEARCH_SUMMARIES) {
      expect(doc.id.trim().length).toBeGreaterThan(0);
      expect(seenIds.has(doc.id)).toBe(false);
      seenIds.add(doc.id);
      expect(validTabs.has(doc.subTab)).toBe(true);
      expect(doc.anchorId.trim().length).toBeGreaterThan(0);
      expect(doc.title.trim().length).toBeGreaterThan(0);
      expect(doc.subtitle.trim().length).toBeGreaterThan(0);
      expect(doc.keywords.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('Spoiler safety & plain player-voice enforcement', () => {
  it('leaks ZERO of the 18 protected spoiler terms in any non-spoiler field of gbaBonus.ts or gbaBonusMeta.ts', () => {
    const safeEntries = [
      ...collectStrings(gbaBonus, 'gbaBonus', { skipSpoilerFields: true }),
      ...collectStrings(gbaBonusMeta, 'gbaBonusMeta', { skipSpoilerFields: true }),
    ];

    const leaks: string[] = [];
    for (const entry of safeEntries) {
      for (const term of PROTECTED_SPOILER_TERMS) {
        const re = new RegExp(`\\b${escapeRegex(term)}\\b`, 'i');
        if (re.test(entry.text)) {
          leaks.push(`${entry.path} leaked '${term}' in "${entry.text}"`);
        }
      }
    }
    expect(leaks).toEqual([]);
  });

  it('blocks multi-token substring matches for all 18 protected queries when spoilerSafe=true and surfaces them when spoilerSafe=false', () => {
    const matchSummaries = (query: string, spoilerSafe: boolean) => {
      const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
      return gbaBonusMeta.GBA_BONUS_SEARCH_SUMMARIES.filter((doc) => {
        const title = !spoilerSafe && doc.spoilerTitle ? doc.spoilerTitle : doc.title;
        const subtitle =
          !spoilerSafe && doc.spoilerSubtitle ? doc.spoilerSubtitle : doc.subtitle;
        const extra = !spoilerSafe && doc.spoilerKeywords ? ` ${doc.spoilerKeywords}` : '';
        const haystack = `${title} ${subtitle} ${doc.keywords}${extra}`.toLowerCase();
        return tokens.every((token) => haystack.includes(token));
      });
    };

    for (const term of PROTECTED_SPOILER_TERMS) {
      const hits = matchSummaries(term, true);
      expect(
        hits,
        `Expected 0 spoiler-safe search hits for '${term}', got ${hits.map((h) => h.id).join(', ')}`,
      ).toHaveLength(0);
    }

    for (const spoilerQuery of [
      'Omega Mk.II',
      'Neo Shinryu',
      'Enuo',
      'Halicarnassus',
      'Necrophobe',
      'Exdeath',
      'Interdimensional Rift',
      'Krile',
      'Merged World',
    ]) {
      expect(matchSummaries(spoilerQuery, false).length).toBeGreaterThan(0);
    }
  });

  it('contains ZERO forbidden developer or pretentious copy words and zero bare /255 fractions', () => {
    const allEntries = [
      ...collectStrings(gbaBonus, 'gbaBonus', { skipSpoilerFields: false }),
      ...collectStrings(gbaBonusMeta, 'gbaBonusMeta', { skipSpoilerFields: false }),
    ].filter((entry) => !entry.path.endsWith('(key)'));

    const violations: string[] = [];
    for (const entry of allEntries) {
      for (const [ruleName, pattern] of FORBIDDEN_COPY_PATTERNS) {
        const matches = entry.text.match(pattern);
        if (matches) {
          violations.push(`${entry.path} [${ruleName}]: ${matches.join(', ')}`);
        }
      }
      for (const odds of entry.text.matchAll(/\b\d{1,3}\/255\b/g)) {
        const idx = odds.index ?? 0;
        const before = entry.text.slice(Math.max(0, idx - 24), idx);
        const after = entry.text.slice(idx + odds[0].length, idx + odds[0].length + 24);
        if (
          !/\d\s*%\s*\(?\s*$/.test(before) &&
          !/^\s*\(?\s*[~≈]?\s*\d+(?:\.\d+)?\s*%/.test(after)
        ) {
          violations.push(`${entry.path} [bare-255]: ${odds[0]}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });
});

describe('gbaBonusStorage isolation, per-UID scoping & security', () => {
  beforeEach(() => {
    originalWindowDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
    mockStorage = new MemoryStorage();
    installMockWindow(mockStorage);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalWindowDescriptor) {
      Object.defineProperty(globalThis, 'window', originalWindowDescriptor);
    } else {
      Reflect.deleteProperty(globalThis, 'window');
    }
  });

  it('has zero static reference to main guide storage keys, companion key, or progressIds', () => {
    const source = fs.readFileSync(
      path.join(repoRoot, 'src/lib/gbaBonusStorage.ts'),
      'utf8',
    );
    expect(source).not.toContain('ff5Guide.state.v2');
    expect(source).not.toContain('ff-guides:companion:ff5');
    expect(source).not.toContain('progressIds');
  });

  it('never touches main guide or companion storage records during save, load, or clear', () => {
    const mainPayload = '{"checked":{"step-01":true},"updatedAt":123}';
    const companionPayload = '{"playstyle":"100%","updatedAt":456}';
    mockStorage.setItem('ff5Guide.state.v2', mainPayload);
    mockStorage.setItem('ff5Guide.state.v2:guest', mainPayload);
    mockStorage.setItem('ff-guides:companion:ff5', companionPayload);

    expect(saveGbaBonusChecked({ 'gb-check-three-shards': true })).toEqual({
      'gb-check-three-shards': true,
    });
    expect(saveGbaBonusChecked({ 'gb-check-cloister-30': true }, 'player-1')).toEqual({
      'gb-check-cloister-30': true,
    });
    // Also verify production searchGuide resolves spoilerSubtitle cleanly
    expect(
      searchGuide('Ultima Weapon', true).find((d) => d.anchorId === 'gear-ultima-weapon')?.subtitle,
    ).not.toMatch(/Shinryu/i);
    expect(
      searchGuide('Ultima Weapon', false).find((d) => d.anchorId === 'gear-ultima-weapon')?.subtitle,
    ).toContain('Neo Shinryu');
    expect(loadGbaBonusChecked()).toEqual({ 'gb-check-three-shards': true });
    expect(loadGbaBonusChecked('player-1')).toEqual({ 'gb-check-cloister-30': true });

    clearGbaBonusChecked();
    clearGbaBonusChecked('player-1');

    expect(mockStorage.getItem('ff5Guide.state.v2')).toBe(mainPayload);
    expect(mockStorage.getItem('ff5Guide.state.v2:guest')).toBe(mainPayload);
    expect(mockStorage.getItem('ff-guides:companion:ff5')).toBe(companionPayload);
  });

  it('scopes storage keys cleanly per UID and keeps guest and signed-in accounts isolated', () => {
    expect(getGbaBonusStorageKey()).toBe(GBA_BONUS_STORAGE_KEY);
    expect(getGbaBonusStorageKey(null)).toBe(GBA_BONUS_STORAGE_KEY);
    expect(getGbaBonusStorageKey('   ')).toBe(GBA_BONUS_STORAGE_KEY);
    expect(getGbaBonusStorageKey('  uid-alpha  ')).toBe(
      `${GBA_BONUS_STORAGE_KEY}:uid:uid-alpha`,
    );

    saveGbaBonusChecked({ 'gb-check-three-shards': true });
    saveGbaBonusChecked({ 'gb-check-archeodemon': true }, 'uid-alpha');
    saveGbaBonusChecked({ 'gb-check-void-sovereign': true }, 'uid-beta');

    expect(loadGbaBonusChecked()).toEqual({ 'gb-check-three-shards': true });
    expect(loadGbaBonusChecked('uid-alpha')).toEqual({ 'gb-check-archeodemon': true });
    expect(loadGbaBonusChecked('uid-beta')).toEqual({ 'gb-check-void-sovereign': true });

    clearGbaBonusChecked('uid-alpha');
    expect(loadGbaBonusChecked('uid-alpha')).toEqual({});
    expect(loadGbaBonusChecked()).toEqual({ 'gb-check-three-shards': true });
    expect(loadGbaBonusChecked('uid-beta')).toEqual({ 'gb-check-void-sovereign': true });
  });

  it('blocks prototype pollution, unknown IDs, and non-true values', () => {
    const poisoned = JSON.parse(
      '{"__proto__":{"polluted":true},"constructor":{"prototype":{"x":1}},"prototype":{"y":1},"gb-check-three-shards":true,"gb-check-temple-unlock":false,"gb-check-grand-aevis":"yes","step-01":true}',
    ) as unknown;

    const clean = sanitizeGbaBonusChecked(poisoned);
    expect(clean).toEqual({ 'gb-check-three-shards': true });
    expect('polluted' in {}).toBe(false);
    expect(Object.getOwnPropertyDescriptor(Object.prototype, 'polluted')).toBeUndefined();
    expect(Object.prototype.hasOwnProperty.call(clean, '__proto__')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(clean, 'constructor')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(clean, 'step-01')).toBe(false);

    expect(sanitizeGbaBonusChecked(null)).toEqual({});
    expect(sanitizeGbaBonusChecked(['gb-check-three-shards'])).toEqual({});
    expect(sanitizeGbaBonusChecked('gb-check-three-shards')).toEqual({});
    expect(sanitizeGbaBonusChecked(42)).toEqual({});
  });

  it('recovers gracefully from malformed storage values and throwing storage stubs', () => {
    for (const bad of ['{broken', '[]', 'null', '123', '"text"', '']) {
      mockStorage.setItem(GBA_BONUS_STORAGE_KEY, bad);
      expect(loadGbaBonusChecked()).toEqual({});
    }

    const quotaStorage: Storage = {
      length: 0,
      clear: () => {
        throw new DOMException('Blocked', 'SecurityError');
      },
      getItem: () => {
        throw new DOMException('Blocked', 'SecurityError');
      },
      key: () => null,
      removeItem: () => {
        throw new DOMException('Blocked', 'SecurityError');
      },
      setItem: () => {
        throw new DOMException('Quota exceeded', 'QuotaExceededError');
      },
    };
    installMockWindow(quotaStorage);

    expect(() => saveGbaBonusChecked({ 'gb-check-three-shards': true })).not.toThrow();
    expect(loadGbaBonusChecked()).toEqual({});
    expect(() => clearGbaBonusChecked()).not.toThrow();

    installMockWindow(() => {
      throw new DOMException('Access denied', 'SecurityError');
    });
    expect(() => saveGbaBonusChecked({ 'gb-check-three-shards': true })).not.toThrow();
    expect(loadGbaBonusChecked()).toEqual({});
    expect(() => clearGbaBonusChecked()).not.toThrow();
  });

  it('enforces the 16 KB UTF-8 byte cap before JSON.parse for both ASCII and multi-byte strings', () => {
    expect(GBA_BONUS_MAX_BYTES).toBe(16 * 1024);

    // 1. Oversized ASCII (> 16,384 chars) rejected on fast length check before JSON.parse
    const parseSpy = vi.spyOn(JSON, 'parse');
    const oversizedAscii = `{"gb-check-three-shards":true${' '.repeat(GBA_BONUS_MAX_BYTES)}}`;
    expect(oversizedAscii.length).toBeGreaterThan(GBA_BONUS_MAX_BYTES);
    mockStorage.setItem(GBA_BONUS_STORAGE_KEY, oversizedAscii);
    expect(loadGbaBonusChecked()).toEqual({});
    expect(parseSpy).not.toHaveBeenCalled();

    // 2. Oversized 3-byte UTF-8 (CJK) whose JS string length <= 16,384 rejected before JSON.parse
    const threeByteOversize = `{"a":"${'あ'.repeat(5462)}"}`;
    expect(threeByteOversize.length).toBeLessThanOrEqual(GBA_BONUS_MAX_BYTES);
    expect(new TextEncoder().encode(threeByteOversize).byteLength).toBeGreaterThan(
      GBA_BONUS_MAX_BYTES,
    );
    mockStorage.setItem(GBA_BONUS_STORAGE_KEY, threeByteOversize);
    expect(loadGbaBonusChecked()).toEqual({});
    expect(parseSpy).not.toHaveBeenCalled();

    // 3. Oversized 4-byte UTF-8 (emoji surrogate pairs) whose JS string length <= 16,384 rejected before JSON.parse
    const fourByteOversize = `{"a":"${'😀'.repeat(4097)}"}`;
    expect(fourByteOversize.length).toBeLessThanOrEqual(GBA_BONUS_MAX_BYTES);
    expect(new TextEncoder().encode(fourByteOversize).byteLength).toBeGreaterThan(
      GBA_BONUS_MAX_BYTES,
    );
    mockStorage.setItem(GBA_BONUS_STORAGE_KEY, fourByteOversize);
    expect(loadGbaBonusChecked()).toEqual({});
    expect(parseSpy).not.toHaveBeenCalled();

    // 4. Valid payload at exact 16,384 UTF-8 bytes still loads cleanly
    const base = '{"gb-check-dark-arts":true}';
    const exactCap = `${base.slice(0, -1)}${' '.repeat(GBA_BONUS_MAX_BYTES - base.length)}}`;
    expect(new TextEncoder().encode(exactCap).byteLength).toBe(GBA_BONUS_MAX_BYTES);
    mockStorage.setItem(GBA_BONUS_STORAGE_KEY, exactCap);
    expect(loadGbaBonusChecked()).toEqual({ 'gb-check-dark-arts': true });
    expect(parseSpy).toHaveBeenCalledTimes(1);
  });
});
