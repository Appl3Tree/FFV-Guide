import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

async function loadTsModule(relPath) {
  const result = await esbuild.build({
    entryPoints: [path.join(root, relPath)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

const [searchMod, walkthroughMod, achMod] = await Promise.all([
  loadTsModule('src/lib/search.ts'),
  loadTsModule('src/data/walkthrough.ts'),
  loadTsModule('src/data/achievementsAndEditions.ts'),
]);

const { SEARCH_DOCUMENTS, searchGuide } = searchMod;
const { WALKTHROUGH_STEPS } = walkthroughMod;
const { ACHIEVEMENTS } = achMod;

// 1. ALL 10 SearchDocument kinds populated & zero duplicate document IDs
const kinds = new Set(SEARCH_DOCUMENTS.map((d) => d.kind));
assert.deepEqual(
  [...kinds].sort(),
  [
    'ability',
    'achievement',
    'bestiary',
    'chest',
    'gba-bonus',
    'item',
    'job',
    'shop',
    'spell',
    'walkthrough',
  ],
  'SEARCH_DOCUMENTS must span ALL 10 SearchDocument kinds',
);

const seenIds = new Set();
for (const doc of SEARCH_DOCUMENTS) {
  assert.ok(doc.id && !seenIds.has(doc.id), `Duplicate or empty search doc id: ${doc.id}`);
  seenIds.add(doc.id);
  assert.ok(doc.title.trim().length > 0, `Empty title on ${doc.id}`);
  assert.ok(doc.subtitle.trim().length > 0, `Empty subtitle on ${doc.id}`);
  assert.ok(doc.keywords.trim().length > 0, `Empty keywords on ${doc.id}`);
  assert.ok(doc.anchorId && doc.anchorId.trim().length > 0, `Missing anchorId on ${doc.id}`);
}

// 2. ZERO protected spoiler leaks in spoilerSafe=true search fields AND walkthrough safe prose
const PROTECTED_SPOILER_TERMS = [
  'Neo Exdeath',
  'Exdeath',
  'Krile',
  "Galuf's sacrifice",
  'Galuf’s sacrifice',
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
];

for (const doc of SEARCH_DOCUMENTS) {
  const safeCombined = `${doc.title} ${doc.subtitle} ${doc.keywords}`.toLowerCase();
  for (const term of PROTECTED_SPOILER_TERMS) {
    const re = new RegExp(`\\b${term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    assert.ok(
      !re.test(safeCombined),
      `SPOILER LEAK in SEARCH_DOCUMENTS safe text '${doc.id}': found '${term}'`,
    );
  }
}

for (const step of WALKTHROUGH_STEPS) {
  const safeProse = [
    step.actTitle,
    step.title,
    step.location,
    step.summary,
    step.editionNote ?? '',
    ...step.directions,
    ...step.pickupChecks.map((p) => `${p.label} ${p.location} ${p.note ?? ''}`),
    ...(step.bossCards ?? []).map((b) => `${b.name} ${b.tactics} ${b.stealDropWarning}`),
    step.gate ? `${step.gate.title} ${step.gate.warning}` : '',
  ].join(' ');

  for (const term of PROTECTED_SPOILER_TERMS) {
    const re = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    assert.ok(
      !re.test(safeProse),
      `SPOILER LEAK in walkthrough safe prose '${step.id}': found '${term}'`,
    );
  }
}

// 3. Every protected spoiler query MUST return 0 hits when spoilerSafe=true and >= 1 hit when spoilerSafe=false
// Also verify raw ACHIEVEMENTS safe fields never leak protected spoiler terms in AchievementsView
for (const ach of ACHIEVEMENTS) {
  const safeAchProse = `${ach.name} ${ach.description} ${ach.howToUnlock}`;
  for (const term of PROTECTED_SPOILER_TERMS) {
    const re = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    assert.ok(
      !re.test(safeAchProse),
      `SPOILER LEAK in ACHIEVEMENTS safe text '${ach.id}': found '${term}'`,
    );
  }
}

for (const secretQuery of [
  'Neo Exdeath',
  'Exdeath',
  'Krile',
  "Galuf's sacrifice",
  "Galuf's World",
  'Galuf’s World',
  'Galuf dies',
  'Interdimensional Rift',
  'Halicarnassus',
  'Necrophobe',
  'Omega Badge',
  'Omega',
  'Shinryu',
  'Merged World',
  'Famed Mimic Gogo',
  'Gogo',
  'Enuo',
]) {
  const safeHits = searchGuide(secretQuery, true);
  assert.equal(
    safeHits.length,
    0,
    `Expected 0 results for '${secretQuery}' in spoilerSafe=true, got ${safeHits.length} (${safeHits[0]?.id ?? ''})`,
  );
  const fullHits = searchGuide(secretQuery, false);
  assert.ok(
    fullHits.length > 0,
    `Expected >= 1 result for '${secretQuery}' in spoilerSafe=false, got 0`,
  );
}

// Verify exact title swapping between spoilerSafe=true and spoilerSafe=false
const safeFinal = searchGuide('Final Void Avatar', true).find((d) => d.anchorId === 'bestiary-302');
assert.ok(safeFinal && safeFinal.title === '#302 Final Void Avatar');
const fullFinal = searchGuide('Neo Exdeath', false).find((d) => d.anchorId === 'bestiary-302');
assert.ok(fullFinal && fullFinal.title === '#302 Neo Exdeath');

const safeOmega = searchGuide('Dimensional Machine Superboss', true).find((d) => d.anchorId === 'bestiary-299');
assert.ok(safeOmega && safeOmega.title === '#299 Dimensional Machine Superboss');
const fullOmega = searchGuide('Omega', false).find((d) => d.anchorId === 'bestiary-299');
assert.ok(fullOmega && fullOmega.title === '#299 Omega');

// 4. Empty & whitespace queries return curated quick jumps respecting spoilerSafe & limit
const safeQuick = searchGuide('', true, 24);
const wsQuick = searchGuide('   ', true, 24);
assert.ok(safeQuick.length >= 12 && safeQuick.length <= 24);
assert.deepEqual(wsQuick, safeQuick);
assert.equal(searchGuide('', true, 6).length, 6);
assert.equal(safeQuick.find((r) => r.anchorId === 'bestiary-302')?.title, '#302 Final Void Avatar');
assert.equal(searchGuide('', false, 24).find((r) => r.anchorId === 'bestiary-302')?.title, '#302 Neo Exdeath');

// 5. High-recall player queries across ALL 9 kinds under spoilerSafe=true
const REQUIRED_RECALL = [
  ['Rapid Fire', 'job-ranger'],
  ['Dual-Wield', 'job-ninja'],
  ['Dualcast', 'job-red-mage'],
  ['Blessed Kiss', 'sub-ability-mix'],
  ['Turtle Soup', 'sub-ability-mix'],
  ['Dragon Power', 'sub-ability-mix'],
  ['Mighty Guard', 'spell-blue-mighty-guard'],
  ['White Wind', 'spell-blue-white-wind'],
  ['Level 5 Death', 'spell-blue-level-5-death'],
  ["Romeo's Ballad", 'spell-song-romeos-ballad'],
  ['Genji Gloves', 'item-acc-genji-gloves'],
  ['Genji Helm', 'item-arm-genji-helm'],
  ['Genji Shield', 'item-arm-genji-shield'],
  ['Genji Armor', 'item-arm-genji-armor'],
  ['Chicken Knife', 'item-wep-chicken-knife'],
  ['Brave Blade', 'item-wep-brave-blade'],
  ['Piano', 'piano-1-tule'],
  ['Masamune', 'sealed-masamune'],
  ['Magus Rod', 'sealed-magus-rod'],
  ["Wizard's Rod", 'sealed-magus-rod'],
  ['Wonder Wand', 'item-wep-wonder-wand'],
  ['Phantom Village', 'shop-phantom-village'],
  ['Karnak Castle', 'step-06-karnak-ship-escape'],
  ['Fork Tower', 'loc-fork-tower'],
  ['Mover', 'bestiary-228'],
  ['Stingray', 'bestiary-203'],
  ['Iron Claw', 'bestiary-238'],
  ['Management Laborer', 'ach-management-laborer'],
  ['Piano Maestro', 'ach-piano-maestro'],
  ['Field Research- Professional', 'ach-field-research-professional'],
  ['Gladiator', 'gba-bonus-jobs'],
  ['Gaia', 'sub-ability-gaia'],
  ['Sword Dance', 'sub-ability-dance'],
];

for (const [query, expectedAnchor] of REQUIRED_RECALL) {
  const hits = searchGuide(query, true, 30);
  assert.ok(
    hits.some((h) => h.anchorId === expectedAnchor),
    `Player query '${query}' failed to recall anchor '${expectedAnchor}'`,
  );
}

// Verify GBA Advance bonus high-recall & spoiler toggles
for (const [q, expectedAnchor] of [
  ['Grand Aevis', 'boss-grand-aevis'],
  ['Archeodemon', 'boss-archeodemon'],
  ['Ultima Weapon', 'gear-ultima-weapon'],
  ['Force Shield', 'gear-force-shield'],
  ['Medal of Smiting', 'gear-medal-of-smiting'],
  ['Dark Arts', 'gba-dark-arts'],
  ['Needle Cannon', 'gba-combine-recipes'],
  ['Cloister of the Dead', 'cloister-overview'],
]) {
  const hit = searchGuide(q, true).find((d) => d.anchorId === expectedAnchor);
  assert.ok(hit, `Missing GBA bonus safe search hit for '${q}' -> '${expectedAnchor}'`);
}

const fullEnuo = searchGuide('Enuo', false).find((d) => d.anchorId === 'boss-void-sovereign');
assert.ok(fullEnuo && fullEnuo.title.includes('Enuo'), 'Missing Enuo in spoilerSafe=false search');
const fullMk2 = searchGuide('Omega Mk.II', false).find((d) => d.anchorId === 'boss-machine-mk2');
assert.ok(fullMk2 && fullMk2.title.includes('Omega Mk.II'), 'Missing Omega Mk.II in spoilerSafe=false search');
const fullNeo = searchGuide('Neo Shinryu', false).find((d) => d.anchorId === 'boss-dragon-neo');
assert.ok(fullNeo && fullNeo.title.includes('Neo Shinryu'), 'Missing Neo Shinryu in spoilerSafe=false search');

// Verify spoilerSubtitle toggles cleanly between spoilerSafe=true and spoilerSafe=false
const safeUltima = searchGuide('Ultima Weapon', true).find((d) => d.anchorId === 'gear-ultima-weapon');
assert.ok(safeUltima && !safeUltima.subtitle.includes('Shinryu'), 'Ultima Weapon safe subtitle must redact Shinryu');
const fullUltima = searchGuide('Ultima Weapon', false).find((d) => d.anchorId === 'gear-ultima-weapon');
assert.ok(fullUltima && fullUltima.subtitle.includes('Neo Shinryu'), 'Ultima Weapon full subtitle must reveal Neo Shinryu');

console.log(
  `[audit-search] PASS — ${SEARCH_DOCUMENTS.length} indexed documents across all 10 kinds, zero spoiler leaks in spoilerSafe=true, all ${REQUIRED_RECALL.length + 8} player queries & spoiler toggles verified.`,
);
