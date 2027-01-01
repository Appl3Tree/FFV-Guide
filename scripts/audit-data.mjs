import assert from 'node:assert/strict';
import fs from 'node:fs';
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

const [
  walkthroughMod,
  bestiaryMod,
  bestiaryMetaMod,
  itemsMod,
  magicMod,
  jobsMod,
  chestsMod,
  achMod,
  progressMod,
  gbaBonusMod,
  gbaBonusMetaMod,
  gbaBonusStorageMod,
] = await Promise.all([
  loadTsModule('src/data/walkthrough.ts'),
  loadTsModule('src/data/bestiary.ts'),
  loadTsModule('src/data/bestiaryMeta.ts'),
  loadTsModule('src/data/itemsEncyclopedia.ts'),
  loadTsModule('src/data/magicAndShops.ts'),
  loadTsModule('src/data/jobsAndAbilities.ts'),
  loadTsModule('src/data/chestsAndCollectibles.ts'),
  loadTsModule('src/data/achievementsAndEditions.ts'),
  loadTsModule('src/data/progressIds.ts'),
  loadTsModule('src/data/gbaBonus.ts'),
  loadTsModule('src/data/gbaBonusMeta.ts'),
  loadTsModule('src/lib/gbaBonusStorage.ts'),
]);

const {
  WALKTHROUGH_STEPS,
  WALKTHROUGH_BY_ID,
  TOTAL_CHESTS,
  TOTAL_HIDDEN_ITEMS,
  TOTAL_MISSABLE_CHESTS,
  TOTAL_MISSABLE_HIDDEN,
} = walkthroughMod;
const { BESTIARY, BESTIARY_BY_NO, MISSABLE_BESTIARY_COUNT, GILGAMESH_GENJI_STEALS } = bestiaryMod;
const { BESTIARY_COUNT, BESTIARY_SUMMARY_ROWS, BESTIARY_SPOILER_NAMES } = bestiaryMetaMod;
const { ITEMS_ENCYCLOPEDIA, ITEMS_BY_ID } = itemsMod;
const { MAGIC_SPELLS, SPELL_BY_ID, TOWN_SHOPS, TOWN_SHOP_BY_ID } = magicMod;
const {
  JOB_CLASSES,
  JOB_BY_ID,
  TOTAL_MASTER_ABP,
  MIX_RECIPES,
  GAIA_TERRAINS,
  RANGER_ANIMALS,
  DANCER_DANCES,
  SPELLBLADE_NOTES,
  GBA_BONUS_JOBS,
} = jobsMod;
const {
  CHEST_LOCATIONS,
  CHEST_LOCATION_BY_ID,
  PIANOS,
  SEALED_WEAPONS,
  TABLETS_GUIDE,
  CHICKEN_VS_BRAVE,
} = chestsMod;
const { ACHIEVEMENTS, ACHIEVEMENT_BY_ID, EDITION_DELTAS } = achMod;
const {
  ALL_PROGRESS_IDS,
  PROGRESS_ID_SET,
  PROGRESS_LABEL_BY_ID,
  TOTAL_TRACKABLES,
  getProgressLabel,
  getPlaystyleIds,
} = progressMod;

const SAFE_KEY_PATTERN = /^[a-z0-9][a-z0-9_-]{0,63}$/;

// 0. Cold-Load Hygiene: progressIds.ts & search.ts must NEVER statically import bestiary.ts or itemsEncyclopedia.ts
for (const relFile of ['src/data/progressIds.ts', 'src/lib/search.ts']) {
  const src = fs.readFileSync(path.join(root, relFile), 'utf8');
  assert.ok(
    !/from\s+['"][^'"]*\/bestiary(?:\.ts)?['"]/.test(src) &&
      !/from\s+['"]\.\/bestiary(?:\.ts)?['"]/.test(src),
    `Cold-load violation: ${relFile} must NOT statically import bestiary.ts (use bestiaryMeta.ts)!`,
  );
  assert.ok(
    !/from\s+['"][^'"]*itemsEncyclopedia(?:\.ts)?['"]/.test(src),
    `Cold-load violation: ${relFile} must NOT statically import itemsEncyclopedia.ts!`,
  );
}
for (const relFile of [
  'src/data/progressIds.ts',
  'src/lib/search.ts',
  'src/data/gbaBonusMeta.ts',
  'src/components/ui/CommandPalette.tsx',
  'src/App.tsx',
  'src/components/views/DrakeHubView.tsx',
]) {
  const src = fs.readFileSync(path.join(root, relFile), 'utf8');
  assert.ok(
    !/(?:from|import\s*\()\s*['"][^'"]*gbaBonus(?:\.ts)?['"]/.test(src),
    `Cold-load violation: ${relFile} must NOT statically import gbaBonus.ts (use gbaBonusMeta.ts)!`,
  );
  assert.ok(
    !/from\s+['"][^'"]*GbaBonusView(?:\.tsx)?['"]/.test(src),
    `Cold-load violation: ${relFile} must NOT statically import GbaBonusView.tsx!`,
  );
}

// 1. Bestiary: EXACT 302 sequential entries (#001 -> #302), 228 normal + 74 bosses,
//    1:1 bestiaryMeta parity, exact 4 Genji steals, separated elements vs statuses
assert.equal(BESTIARY.length, 302, `Expected 302 bestiary entries, got ${BESTIARY.length}`);
assert.equal(BESTIARY_COUNT, 302, `Expected BESTIARY_COUNT=302, got ${BESTIARY_COUNT}`);
assert.equal(
  BESTIARY_SUMMARY_ROWS.length,
  BESTIARY.length,
  `BESTIARY_SUMMARY_ROWS length (${BESTIARY_SUMMARY_ROWS.length}) != BESTIARY.length`,
);
assert.equal(MISSABLE_BESTIARY_COUNT, BESTIARY.filter((e) => e.isMissable).length);
assert.ok(MISSABLE_BESTIARY_COUNT >= 70, `Expected >= 70 missable bestiary entries, got ${MISSABLE_BESTIARY_COUNT}`);

const STATUS_ONLY_RE =
  /\b(KO|Silence|Sleep|Paralyze|Darkness|Petrify|Confuse|Mini|Toad|Berserk|Slow|Stop|Old|Zombie)\b/;
const ELEMENT_ONLY_RE = /\b(Fire|Ice|Lightning|Earth|Water|Holy|Wind)\b/;
const FORBIDDEN_LOCATION_SPOILER_RE =
  /\b(The Rift|Interdimensional Rift|Castle Exdeath|Dimension Castle|Merged World|Final World|Exdeath|Omega|Shinryu|Gogo|Enuo|Krile|Cresent|Guido|Overworld —|Ronka Ruins Level)\b/i;
const GLUED_LOCATION_RE = /([a-z][A-Z]|%|:|\+|\s{2,}|\bSunken,\s*Tower)/;

let bossCount = 0;
let normalCount = 0;

for (let i = 0; i < 302; i += 1) {
  const expectedNo = String(i + 1).padStart(3, '0');
  const entry = BESTIARY[i];
  const [metaNo, metaId, metaName, metaMissable, metaRare] = BESTIARY_SUMMARY_ROWS[i];

  assert.equal(entry.no, expectedNo, `Bestiary index ${i} expected #${expectedNo}, got #${entry.no}`);
  assert.equal(entry.id, `bestiary-${expectedNo}`, `Bestiary #${expectedNo} id mismatch`);
  assert.equal(BESTIARY_BY_NO[expectedNo], entry, `BESTIARY_BY_NO missing #${expectedNo}`);

  // 1:1 bestiaryMeta parity
  assert.equal(metaNo, entry.no);
  assert.equal(metaId, entry.id);
  assert.equal(metaName, entry.name);
  assert.equal(metaMissable, Boolean(entry.isMissable));
  assert.equal(metaRare, Boolean(entry.isRare));
  if (entry.spoilerName) {
    assert.equal(BESTIARY_SPOILER_NAMES[entry.id], entry.spoilerName);
  }

  for (const field of ['level', 'exp', 'gil', 'abp']) {
    assert.ok(
      typeof entry[field] === 'number' && Number.isInteger(entry[field]) && entry[field] >= 0,
      `Bestiary #${expectedNo} invalid integer ${field}: ${entry[field]}`,
    );
  }
  for (const field of ['name', 'hp', 'locations', 'weaknesses', 'elementalResistances', 'statusVulnerabilities', 'notes']) {
    assert.ok(
      typeof entry[field] === 'string' && entry[field].trim().length > 0,
      `Bestiary #${expectedNo} missing non-empty ${field}`,
    );
  }
  assert.ok(
    !STATUS_ONLY_RE.test(entry.elementalResistances),
    `Bestiary #${expectedNo} conflates status into elementalResistances: '${entry.elementalResistances}'`,
  );
  assert.ok(
    !ELEMENT_ONLY_RE.test(entry.statusVulnerabilities),
    `Bestiary #${expectedNo} conflates element into statusVulnerabilities: '${entry.statusVulnerabilities}'`,
  );
  assert.ok(
    !FORBIDDEN_LOCATION_SPOILER_RE.test(entry.locations),
    `Bestiary #${expectedNo} leaks unmasked spoiler/raw place name in locations: '${entry.locations}'`,
  );
  assert.ok(
    !GLUED_LOCATION_RE.test(entry.locations),
    `Bestiary #${expectedNo} has glued/malformed location tokens: '${entry.locations}'`,
  );
  for (const m of entry.locations.matchAll(/\d[A-Za-z]/g)) {
    const slice = entry.locations.slice(Math.max(0, m.index - 1), m.index + 4);
    assert.ok(
      /^[\s(\-/B]?\d+[Ff](?:$|[\s),/\-+])/.test(slice),
      `Bestiary #${expectedNo} has glued digit+word in locations ('${slice}'): '${entry.locations}'`,
    );
  }

  if (i + 1 >= 229) {
    assert.equal(entry.isBoss, true, `Bestiary #${expectedNo} must have isBoss: true`);
    bossCount += 1;
  } else {
    assert.ok(!entry.isBoss, `Normal enemy #${expectedNo} must not have isBoss: true`);
    normalCount += 1;
  }

  if (entry.isMissable) {
    assert.ok(
      typeof entry.missableCutoff === 'string' && entry.missableCutoff.trim().length > 0,
      `Missable #${expectedNo} missing missableCutoff`,
    );
  }

  assert.ok(Array.isArray(entry.drops));
  for (const drop of entry.drops) {
    assert.ok(typeof drop.item === 'string' && drop.item.trim().length > 0);
    assert.ok(drop.kind === 'drop' || drop.kind === 'steal');
  }
}

assert.equal(normalCount, 228, `Expected 228 normal enemies, got ${normalCount}`);
assert.equal(bossCount, 74, `Expected 74 bosses (#229-#302), got ${bossCount}`);

// Exact 4 Gilgamesh Genji Steals + 6 Gilgamesh Bestiary entries
assert.equal(GILGAMESH_GENJI_STEALS.length, 4, 'Expected exact 4 Genji steals');
assert.deepEqual(
  GILGAMESH_GENJI_STEALS.map((g) => [g.piece, g.bestiaryNo]),
  [
    ['Genji Gloves', '262'],
    ['Genji Helm', '272'],
    ['Genji Shield', '295'],
    ['Genji Armor', '298'],
  ],
  'Exact 4 Genji steals must be Gloves #262, Helm #272, Shield #295, Armor #298',
);
for (const no of ['255', '256', '262', '272', '295', '298']) {
  assert.equal(BESTIARY_BY_NO[no].name, 'Gilgamesh', `Expected #${no} to be Gilgamesh`);
}
for (const { piece, bestiaryNo } of GILGAMESH_GENJI_STEALS) {
  assert.ok(
    BESTIARY_BY_NO[bestiaryNo].drops.some((d) => d.kind === 'steal' && d.item === piece),
    `Bestiary #${bestiaryNo} must list steal '${piece}'`,
  );
}
assert.equal(BESTIARY_BY_NO['001'].name, 'Goblin');
assert.equal(BESTIARY_BY_NO['299'].spoilerName, 'Omega');
assert.equal(BESTIARY_BY_NO['299'].hp, '55,530');
assert.equal(BESTIARY_BY_NO['300'].spoilerName, 'Shinryu');
assert.equal(BESTIARY_BY_NO['300'].hp, '55,500');
assert.equal(BESTIARY_BY_NO['302'].spoilerName, 'Neo Exdeath');

// 2. Items Encyclopedia: comprehensive PR catalog, 100% bidirectional droppedByNos, zero GBA-only items
assert.ok(ITEMS_ENCYCLOPEDIA.length >= 200, `Expected >= 200 PR items, got ${ITEMS_ENCYCLOPEDIA.length}`);
const seenItemIds = new Set();
const itemByName = new Map();

for (const item of ITEMS_ENCYCLOPEDIA) {
  assert.ok(SAFE_KEY_PATTERN.test(item.id), `Invalid item id: ${item.id}`);
  assert.ok(!seenItemIds.has(item.id), `Duplicate item id: ${item.id}`);
  seenItemIds.add(item.id);
  assert.equal(ITEMS_BY_ID[item.id], item);
  assert.ok(!itemByName.has(item.name), `Duplicate item name: ${item.name}`);
  itemByName.set(item.name, item);

  const seenNos = new Set();
  for (const no of item.droppedByNos) {
    assert.ok(!seenNos.has(no), `Item ${item.id} duplicate droppedByNos '${no}'`);
    seenNos.add(no);
    const enemy = BESTIARY_BY_NO[no];
    assert.ok(enemy, `Item '${item.name}' references unknown bestiary #${no}`);
    assert.ok(
      enemy.drops.some((dr) => dr.item === item.name),
      `Bidirectional mismatch: Item '${item.name}' lists #${no} (${enemy.name}), but #${no}.drops lacks '${item.name}'`,
    );
  }
}

for (const enemy of BESTIARY) {
  for (const drop of enemy.drops) {
    const enc = itemByName.get(drop.item);
    assert.ok(enc, `Bestiary #${enemy.no} (${enemy.name}) drop '${drop.item}' missing from ITEMS_ENCYCLOPEDIA`);
    assert.ok(
      enc.droppedByNos.includes(enemy.no),
      `Reverse bidirectional mismatch: #${enemy.no} drops '${drop.item}', but item.droppedByNos omits '${enemy.no}'`,
    );
  }
}

// Verify battle-usable weapons/rods tagged & zero GBA-only bonus gear leaked
const battleUsable = ITEMS_ENCYCLOPEDIA.filter((it) => Boolean(it.battleCastSpell));
assert.ok(battleUsable.length >= 10, `Expected >= 10 battleCastSpell weapons, got ${battleUsable.length}`);
for (const bw of battleUsable) {
  assert.equal(bw.category, 'weapon');
}
for (const forbidden of [
  'Ultima Weapon',
  'Apocalypse',
  'Gladius',
  'Longinus',
  'Mutsunokami',
  'Kagenui',
  'Mace of Zeus',
  'Force Shield',
  'Grand Helm',
  'Royal Crown',
  'Maximillian',
  'Vishnu Vest',
  'Robe of Lords',
]) {
  assert.ok(!itemByName.has(forbidden), `GBA-only item '${forbidden}' must NOT appear in PR ITEMS_ENCYCLOPEDIA`);
}

// 3. Magic Spells: EXACT 107 (18W/18B/18T/15S/30Blue/8Songs) & 16 PR Shops
assert.equal(MAGIC_SPELLS.length, 107, `Expected 107 PR spells/songs, got ${MAGIC_SPELLS.length}`);
assert.equal(MAGIC_SPELLS.filter((s) => s.school === 'white').length, 18);
assert.equal(MAGIC_SPELLS.filter((s) => s.school === 'black').length, 18);
assert.equal(MAGIC_SPELLS.filter((s) => s.school === 'time').length, 18);
assert.equal(MAGIC_SPELLS.filter((s) => s.school === 'summon').length, 15);
assert.equal(MAGIC_SPELLS.filter((s) => s.school === 'blue').length, 30);
assert.equal(MAGIC_SPELLS.filter((s) => s.school === 'song').length, 8);

const missableSummons = MAGIC_SPELLS.filter(
  (s) => s.school === 'summon' && s.recovery === 'permanent-missable',
).map((s) => s.name);
assert.deepEqual(
  missableSummons.sort(),
  ['Carbuncle', 'Catoblepas', 'Shiva'],
  'Permanently missable PR summons must be EXACTLY Carbuncle, Catoblepas, Shiva',
);
assert.ok(
  MAGIC_SPELLS.filter((s) => s.school === 'blue').every((s) => s.recovery === 'revisitable'),
  'All 30 PR Blue Magic spells must have recovery: revisitable (none permanently missable in PR!)',
);
const missableSongs = MAGIC_SPELLS.filter(
  (s) => s.school === 'song' && s.recovery === 'permanent-missable',
).map((s) => s.name);
assert.deepEqual(
  missableSongs.sort(),
  ['Alluring Air', "Mana's Paean", "Romeo's Ballad"],
  'Permanently missable PR Bard Songs must be EXACTLY Alluring Air, Mana’s Paean, Romeo’s Ballad',
);

for (const spell of MAGIC_SPELLS) {
  assert.ok(SAFE_KEY_PATTERN.test(spell.id), `Invalid spell id: ${spell.id}`);
  assert.equal(SPELL_BY_ID[spell.id], spell);
}

assert.equal(TOWN_SHOPS.length, 16, `Expected 16 PR shop stops, got ${TOWN_SHOPS.length}`);
for (const shop of TOWN_SHOPS) {
  assert.equal(TOWN_SHOP_BY_ID[shop.id], shop);
  for (const w of shop.weapons) assert.ok(itemByName.has(w.name), `Shop ${shop.town} unknown weapon '${w.name}'`);
  for (const a of shop.armor) assert.ok(itemByName.has(a.name), `Shop ${shop.town} unknown armor '${a.name}'`);
  for (const it of shop.items) assert.ok(itemByName.has(it.name), `Shop ${shop.town} unknown item '${it.name}'`);
}

// 4. Jobs (EXACT 22 PR Jobs, Dragoon 560 ABP, exact 12,813 ABP sum) & Sub-Abilities
assert.equal(JOB_CLASSES.length, 22, `Expected 22 PR jobs, got ${JOB_CLASSES.length}`);
assert.equal(JOB_BY_ID['job-dragoon'].totalAbp, 560, 'PR Dragoon mastery MUST be 560 ABP (Jump = 10 ABP)');
assert.equal(JOB_BY_ID['job-dragoon'].abpLevels[0].abp, 10, 'PR Dragoon Jump MUST cost 10 ABP');

let abpGrandTotal = 0;
for (const job of JOB_CLASSES) {
  assert.ok(SAFE_KEY_PATTERN.test(job.id));
  assert.ok(SAFE_KEY_PATTERN.test(job.checkId));
  assert.equal(JOB_BY_ID[job.id], job);
  if (job.id === 'job-freelancer') {
    assert.equal(job.totalAbp, 0);
  } else {
    assert.ok(job.abpLevels.length >= 1, `Leveled job ${job.id} must have non-empty abpLevels`);
    let cum = 0;
    for (let idx = 0; idx < job.abpLevels.length; idx += 1) {
      const lv = job.abpLevels[idx];
      assert.equal(lv.level, idx + 1, `${job.id} level index mismatch`);
      assert.ok(lv.abp > 0);
      cum += lv.abp;
      assert.equal(lv.cumulativeAbp, cum, `${job.id} Lv.${lv.level} cumulativeAbp mismatch`);
    }
    assert.equal(cum, job.totalAbp, `${job.id} sum(abpLevels) (${cum}) != totalAbp (${job.totalAbp})`);
    abpGrandTotal += job.totalAbp;
  }
}
assert.equal(TOTAL_MASTER_ABP, 12813, `Expected TOTAL_MASTER_ABP = 12813, got ${TOTAL_MASTER_ABP}`);
assert.equal(abpGrandTotal, TOTAL_MASTER_ABP, `Sum of all 21 jobs (${abpGrandTotal}) != TOTAL_MASTER_ABP (${TOTAL_MASTER_ABP})`);

assert.ok(MIX_RECIPES.length >= 40, `Expected >= 40 Mix recipes, got ${MIX_RECIPES.length}`);
assert.ok(MIX_RECIPES.some((m) => m.name === 'Blessed Kiss'), 'Missing Blessed Kiss Mix recipe');
assert.ok(
  MIX_RECIPES.some((m) => m.name === 'Turtle Soup' && m.category === 'debuff'),
  'Turtle Soup must be categorized as an enemy debuff',
);
assert.ok(!MIX_RECIPES.some((m) => m.name === 'Hero Cocktail'), 'Hero Cocktail is !Drink, NOT a !Mix recipe!');
assert.equal(GAIA_TERRAINS.length, 20, `Expected 20 Gaia terrain rows, got ${GAIA_TERRAINS.length}`);
assert.equal(RANGER_ANIMALS.length, 9, `Expected 9 Ranger Animals, got ${RANGER_ANIMALS.length}`);
assert.equal(DANCER_DANCES.length, 4, `Expected 4 Dancer rolls, got ${DANCER_DANCES.length}`);
assert.equal(SPELLBLADE_NOTES.length, 12, `Expected 12 Spellblade tier notes, got ${SPELLBLADE_NOTES.length}`);
assert.equal(GBA_BONUS_JOBS.length, 4, `Expected 4 GBA Bonus Jobs, got ${GBA_BONUS_JOBS.length}`);

// 5. Chests & Collectibles (EXACT 215/90 chests, 56/16 hidden, Moore 12/9, 8 Pianos, 12 Sealed Weapons, 4 Tablets)
const totalLocChests = CHEST_LOCATIONS.reduce((s, l) => s + l.chestCount, 0);
const totalLocMissChests = CHEST_LOCATIONS.reduce((s, l) => s + l.missableChestCount, 0);
const totalLocHidden = CHEST_LOCATIONS.reduce((s, l) => s + l.hiddenItemCount, 0);
const totalLocMissHidden = CHEST_LOCATIONS.reduce((s, l) => s + l.missableHiddenCount, 0);
assert.equal(totalLocChests, 215, `CHEST_LOCATIONS chests must equal 215, got ${totalLocChests}`);
assert.equal(totalLocMissChests, 90, `CHEST_LOCATIONS missable chests must equal 90, got ${totalLocMissChests}`);
assert.equal(totalLocHidden, 56, `CHEST_LOCATIONS hidden items must equal 56, got ${totalLocHidden}`);
assert.equal(totalLocMissHidden, 16, `CHEST_LOCATIONS missable hidden items must equal 16, got ${totalLocMissHidden}`);

// Exact Great Forest of Moore split (12 chests, 9 pre-fire missable + 3 post-fire W3 revisitable)
const mooreLoc = CHEST_LOCATION_BY_ID['loc-great-forest-of-moore'];
assert.ok(mooreLoc, 'Missing loc-great-forest-of-moore');
assert.equal(mooreLoc.chestCount, 12, 'Great Forest of Moore must have chestCount === 12');
assert.equal(mooreLoc.missableChestCount, 9, 'Great Forest of Moore must have missableChestCount === 9');

for (const loc of CHEST_LOCATIONS) {
  assert.ok(SAFE_KEY_PATTERN.test(loc.id));
  assert.equal(CHEST_LOCATION_BY_ID[loc.id], loc);
  assert.ok(WALKTHROUGH_BY_ID[loc.walkthroughStepId], `Location ${loc.id} points to unknown step ${loc.walkthroughStepId}`);
}

assert.equal(PIANOS.length, 8, `Expected 8 Pianos, got ${PIANOS.length}`);
assert.ok(
  PIANOS[0].town === 'Tule' && PIANOS[0].worldsAccessible.includes('World 3'),
  'Tule Piano #1 must note World 3 accessibility (NOT permanently missable!)',
);
assert.equal(SEALED_WEAPONS.length, 12, `Expected 12 Sealed Weapons, got ${SEALED_WEAPONS.length}`);
assert.equal(TABLETS_GUIDE.length, 4, `Expected 4 Tablets, got ${TABLETS_GUIDE.length}`);
assert.equal(CHICKEN_VS_BRAVE.braveBlade.baseAtk, 150);
assert.match(CHICKEN_VS_BRAVE.braveBlade.prPatchNote, /\b1\.0\.7\b/);
assert.equal(CHICKEN_VS_BRAVE.chickenKnife.maxAtk, 127);

// 6. Walkthrough: EXACT 24 stops summing to 215/90 chests & 56/16 hidden items
assert.equal(TOTAL_CHESTS, 215);
assert.equal(TOTAL_HIDDEN_ITEMS, 56);
assert.equal(TOTAL_MISSABLE_CHESTS, 90);
assert.equal(TOTAL_MISSABLE_HIDDEN, 16);
assert.equal(WALKTHROUGH_STEPS.length, 24, `Expected 24 walkthrough steps, got ${WALKTHROUGH_STEPS.length}`);

let runChests = 0;
let runMissChests = 0;
let runHidden = 0;
let runMissHidden = 0;
const linkedLocIds = new Set();

for (let i = 0; i < WALKTHROUGH_STEPS.length; i += 1) {
  const step = WALKTHROUGH_STEPS[i];
  assert.equal(step.order, i + 1);
  assert.ok(SAFE_KEY_PATTERN.test(step.checkId));
  assert.equal(WALKTHROUGH_BY_ID[step.id], step);
  assert.ok(step.directions.length >= 3, `Step ${step.id} needs >= 3 directions`);

  runChests += step.chestDelta;
  runMissChests += step.missableChestCount;
  runHidden += step.hiddenItemDelta;
  runMissHidden += step.missableHiddenCount;
  assert.equal(step.cumulativeChests, runChests, `Step ${step.id} cumulativeChests mismatch`);
  assert.equal(step.cumulativeHiddenItems, runHidden, `Step ${step.id} cumulativeHiddenItems mismatch`);

  let stepLocC = 0;
  let stepLocMC = 0;
  let stepLocH = 0;
  let stepLocMH = 0;
  for (const locId of step.linkedChestLocationIds ?? []) {
    const loc = CHEST_LOCATION_BY_ID[locId];
    assert.ok(loc, `Step ${step.id} unknown chest location '${locId}'`);
    assert.ok(!linkedLocIds.has(locId), `Chest location '${locId}' linked more than once`);
    linkedLocIds.add(locId);
    stepLocC += loc.chestCount;
    stepLocMC += loc.missableChestCount;
    stepLocH += loc.hiddenItemCount;
    stepLocMH += loc.missableHiddenCount;
  }
  assert.equal(stepLocC, step.chestDelta, `Step ${step.id} linked chest sum (${stepLocC}) != chestDelta (${step.chestDelta})`);
  assert.equal(stepLocMC, step.missableChestCount, `Step ${step.id} linked missable chest sum != missableChestCount`);
  assert.equal(stepLocH, step.hiddenItemDelta, `Step ${step.id} linked hidden sum != hiddenItemDelta`);
  assert.equal(stepLocMH, step.missableHiddenCount, `Step ${step.id} linked missable hidden sum != missableHiddenCount`);

  for (const no of step.linkedBestiaryNos ?? []) assert.ok(BESTIARY_BY_NO[no], `Step ${step.id} unknown #${no}`);
  for (const sp of step.linkedSpellIds ?? []) assert.ok(SPELL_BY_ID[sp], `Step ${step.id} unknown spell ${sp}`);
  for (const jId of step.linkedJobIds ?? []) assert.ok(JOB_BY_ID[jId], `Step ${step.id} unknown job ${jId}`);
  for (const aId of step.linkedAchievementIds ?? []) assert.ok(ACHIEVEMENT_BY_ID[aId], `Step ${step.id} unknown ach ${aId}`);
  for (const shop of step.inlineShops ?? []) {
    if (shop.targetShopId) assert.ok(TOWN_SHOP_BY_ID[shop.targetShopId], `Step ${step.id} unknown shop ${shop.targetShopId}`);
  }
  for (const boss of step.bossCards ?? []) assert.ok(BESTIARY_BY_NO[boss.bestiaryNo], `Step ${step.id} bossCard unknown #${boss.bestiaryNo}`);
  for (const pickup of step.pickupChecks) assert.ok(SAFE_KEY_PATTERN.test(pickup.id));
}

assert.equal(runChests, 215);
assert.equal(runMissChests, 90);
assert.equal(runHidden, 56);
assert.equal(runMissHidden, 16);
assert.equal(linkedLocIds.size, CHEST_LOCATIONS.length, 'Every CHEST_LOCATION must be linked once in WALKTHROUGH_STEPS');

// 7. Achievements (39 Steam/PS4: 1P/4G/12S/22B = 1,350 pts; 38 Xbox = EXACT 1,000G) & Edition Deltas
assert.equal(ACHIEVEMENTS.length, 39, `Expected 39 achievements, got ${ACHIEVEMENTS.length}`);
assert.equal(ACHIEVEMENTS.filter((a) => a.psGrade === 'Platinum').length, 1);
assert.equal(ACHIEVEMENTS.filter((a) => a.psGrade === 'Gold').length, 4);
assert.equal(ACHIEVEMENTS.filter((a) => a.psGrade === 'Silver').length, 12);
assert.equal(ACHIEVEMENTS.filter((a) => a.psGrade === 'Bronze').length, 22);
const psPoints =
  1 * 300 + 4 * 90 + 12 * 30 + 22 * 15; // 300 + 360 + 360 + 330 = 1,350 pts
assert.equal(psPoints, 1350);

assert.equal(ACHIEVEMENT_BY_ID['ach-master-of-v'].xboxGamerscore, null);
const xboxAchs = ACHIEVEMENTS.filter((a) => a.xboxGamerscore !== null);
assert.equal(xboxAchs.length, 38, `Expected 38 Xbox achievements, got ${xboxAchs.length}`);
const xboxTotal = xboxAchs.reduce((s, a) => s + a.xboxGamerscore, 0);
assert.equal(xboxTotal, 1000, `Expected EXACT 1,000G Xbox Gamerscore, got ${xboxTotal}G`);
assert.equal(ACHIEVEMENT_BY_ID['ach-management-laborer'].name, 'Management Laborer');
assert.ok(ACHIEVEMENT_BY_ID['ach-management-laborer'].howToUnlock.includes('12,813'));
assert.ok(EDITION_DELTAS.length >= 6);

// 8. Progress IDs: unique, Firestore-safe, <2000 keys, <=64000 chars, 1:1 True 100% parity
assert.equal(PROGRESS_ID_SET.size, ALL_PROGRESS_IDS.length, 'Duplicate IDs in ALL_PROGRESS_IDS');
assert.equal(TOTAL_TRACKABLES, ALL_PROGRESS_IDS.length);
assert.deepEqual(getPlaystyleIds('100%'), ALL_PROGRESS_IDS, '1:1 Hub Parity violated');
assert.ok(ALL_PROGRESS_IDS.length < 2000, 'ALL_PROGRESS_IDS exceeds 2000 Firestore key cap');
const joinedLen = ALL_PROGRESS_IDS.join(',').length;
assert.ok(joinedLen <= 64000, `Joined progress IDs length (${joinedLen}) exceeds 64,000`);

for (const id of ALL_PROGRESS_IDS) {
  assert.ok(SAFE_KEY_PATTERN.test(id), `Progress ID '${id}' fails Firestore SAFE_KEY_PATTERN`);
  assert.ok(PROGRESS_LABEL_BY_ID[id]?.trim().length > 0, `Missing label for '${id}'`);
  assert.ok(getProgressLabel(id, true).trim().length > 0);
  assert.ok(getProgressLabel(id, false).trim().length > 0);
}
for (const mode of ['story', 'platinum', '100%']) {
  const ids = getPlaystyleIds(mode);
  assert.equal(new Set(ids).size, ids.length, `Duplicate IDs in playstyle '${mode}'`);
}

// 9. Isolated GBA Advance Bonus Postgame Checks (599 PR IDs untouched)
const {
  ALL_GBA_BONUS_CHECK_IDS,
  SEALED_TEMPLE_REGIONS,
  SEALED_TEMPLE_BOSSES,
  GBA_BONUS_JOB_GUIDES,
  COMBINE_RECIPE_FAMILIES,
  DARK_ARTS_SPELLS,
  CLOISTER_WAVES,
} = gbaBonusMod;
const { ALLOWED_GBA_BONUS_IDS } = gbaBonusStorageMod;

assert.equal(TOTAL_TRACKABLES, 599, `Expected 599 untouched PR progress IDs, got ${TOTAL_TRACKABLES}`);
assert.equal(ALL_GBA_BONUS_CHECK_IDS.length, 10, 'Expected 10 isolated GBA bonus milestone IDs');
assert.deepEqual(
  [...ALLOWED_GBA_BONUS_IDS].sort(),
  [...ALL_GBA_BONUS_CHECK_IDS].sort(),
  'ALLOWED_GBA_BONUS_IDS must match ALL_GBA_BONUS_CHECK_IDS 1:1',
);
for (const bonusId of ALL_GBA_BONUS_CHECK_IDS) {
  assert.ok(!PROGRESS_ID_SET.has(bonusId), `GBA bonus ID '${bonusId}' collides with PR progressIds!`);
}
assert.equal(SEALED_TEMPLE_REGIONS.length, 11, 'Expected 10 Sealed Temple wings + Hall of Tranquility');
assert.equal(SEALED_TEMPLE_BOSSES.length, 7, 'Expected 7 Sealed Temple bosses');
assert.equal(GBA_BONUS_JOB_GUIDES.length, 4, 'Expected 4 GBA bonus jobs');
assert.deepEqual(
  GBA_BONUS_JOB_GUIDES.map((j) => j.totalAbp),
  [700, 500, 520, 750],
  'Expected verified GBA bonus job ABP totals [700, 500, 520, 750]',
);
assert.equal(COMBINE_RECIPE_FAMILIES.length, 16, 'Expected 16 Combine families (48 recipes)');
assert.equal(DARK_ARTS_SPELLS.length, 10, 'Expected 10 Dark Arts spells');
assert.equal(CLOISTER_WAVES.length, 6, 'Expected 6 Cloister waves');
assert.equal(
  CLOISTER_WAVES.reduce((sum, w) => sum + w.bosses.length, 0),
  30,
  'Expected 30 total Cloister of the Dead bosses',
);

// Verify 1:1 boss & job anchor parity in lightweight gbaBonusMeta.ts
const gbaMetaAnchors = new Set(gbaBonusMetaMod.GBA_BONUS_SEARCH_SUMMARIES.map((m) => m.anchorId));
for (const expectedAnchor of [
  'sealed-temple-unlock',
  'cloister-overview',
  'cloister-waves',
  'gba-combine-recipes',
  'gba-predict-table',
  'gba-dark-arts',
  ...SEALED_TEMPLE_BOSSES.map((b) => b.id),
  ...GBA_BONUS_JOB_GUIDES.map((j) => j.id),
]) {
  assert.ok(
    gbaMetaAnchors.has(expectedAnchor),
    `gbaBonusMeta.ts missing search summary for anchor '${expectedAnchor}'`,
  );
}

console.log(
  `[audit-data] PASS — 302 Bestiary (228+74, 4 Genji steals), ${ITEMS_ENCYCLOPEDIA.length} Items (100% bidirectional), 107 Spells (18W/18B/18T/15S/30Blue/8Songs), 16 Shops, 22 Jobs (${TOTAL_MASTER_ABP} ABP, Dragoon 560), 215/90 Chests (Moore 12/9), 56/16 Hidden, 8 Pianos, 12 Sealed Weapons, 39 Trophies / 38 Xbox (1,000G), ${TOTAL_TRACKABLES} Firestore-safe progress IDs, plus isolated GBA Advance Bonus (10 wings + Hall of Tranquility, 7 bosses, 4 jobs [700/500/520/750 ABP], 16 Combine families, 10 Dark Arts, 30-boss Cloister of the Dead).`,
);
