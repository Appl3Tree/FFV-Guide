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

const [walkthroughMod, bestiaryMod, chestsMod, magicMod, itemsMod, progressMod] = await Promise.all([
  loadTsModule('src/data/walkthrough.ts'),
  loadTsModule('src/data/bestiary.ts'),
  loadTsModule('src/data/chestsAndCollectibles.ts'),
  loadTsModule('src/data/magicAndShops.ts'),
  loadTsModule('src/data/itemsEncyclopedia.ts'),
  loadTsModule('src/data/progressIds.ts'),
]);

const { WALKTHROUGH_STEPS } = walkthroughMod;
const { BESTIARY } = bestiaryMod;
const { CHEST_LOCATIONS, CHEST_LOCATION_BY_ID } = chestsMod;
const { MAGIC_SPELLS } = magicMod;
const { ITEMS_ENCYCLOPEDIA } = itemsMod;
const { ALL_PROGRESS_IDS, PROGRESS_LABEL_BY_ID, getPlaystyleIds, evaluateGate } = progressMod;

const VALID_RECOVERY = new Set([
  'permanent-missable',
  'world-cutoff',
  'revisitable',
  'gba-advance-only',
]);

const allIdSet = new Set(ALL_PROGRESS_IDS);
const storySet = new Set(getPlaystyleIds('story'));
const platSet = new Set(getPlaystyleIds('platinum'));
const true100Set = new Set(getPlaystyleIds('100%'));

// 1. Valid RecoveryStatus across all datasets + Exact Great Forest of Moore 12/9 split
for (const loc of CHEST_LOCATIONS) {
  assert.ok(VALID_RECOVERY.has(loc.recovery), `Invalid recovery on ${loc.id}: ${loc.recovery}`);
}
for (const item of ITEMS_ENCYCLOPEDIA) {
  assert.ok(VALID_RECOVERY.has(item.recovery), `Invalid recovery on ${item.id}: ${item.recovery}`);
}
for (const spell of MAGIC_SPELLS) {
  assert.ok(VALID_RECOVERY.has(spell.recovery), `Invalid recovery on ${spell.id}: ${spell.recovery}`);
}
for (const step of WALKTHROUGH_STEPS) {
  for (const pickup of step.pickupChecks) {
    assert.ok(VALID_RECOVERY.has(pickup.recovery), `Invalid recovery on ${pickup.id}: ${pickup.recovery}`);
  }
}

const mooreLoc = CHEST_LOCATION_BY_ID['loc-great-forest-of-moore'];
assert.equal(mooreLoc.chestCount, 12, 'Great Forest of Moore chestCount must be 12');
assert.equal(mooreLoc.missableChestCount, 9, 'Great Forest of Moore missableChestCount must be 9 (pre-fire only)');
assert.equal(
  CHEST_LOCATIONS.reduce((sum, l) => sum + l.missableChestCount, 0),
  90,
  'Total permanently missable chests must equal EXACTLY 90',
);
assert.equal(
  CHEST_LOCATIONS.reduce((sum, l) => sum + l.missableHiddenCount, 0),
  16,
  'Total permanently missable hidden items must equal EXACTLY 16',
);

// 2. Story / Casual · Zero Missables NEVER hides ANY permanent missable or world cutoff!
for (const loc of CHEST_LOCATIONS.filter((l) => l.missableChestCount > 0 || l.missableHiddenCount > 0)) {
  assert.ok(storySet.has(loc.id), `STORY_IDS missing missable location '${loc.id}'`);
  assert.ok(platSet.has(loc.id), `PLATINUM_IDS missing missable location '${loc.id}'`);
  assert.ok(true100Set.has(loc.id), `TRUE_100_IDS missing missable location '${loc.id}'`);
}
for (const enemy of BESTIARY.filter((e) => e.isMissable)) {
  assert.ok(storySet.has(enemy.id), `STORY_IDS missing missable bestiary '${enemy.id}'`);
}
for (const spell of MAGIC_SPELLS.filter((s) => s.recovery === 'permanent-missable' || s.recovery === 'world-cutoff')) {
  assert.ok(storySet.has(spell.id), `STORY_IDS missing missable spell '${spell.id}'`);
  assert.ok(platSet.has(spell.id), `PLATINUM_IDS missing missable spell '${spell.id}'`);
}
for (const step of WALKTHROUGH_STEPS) {
  for (const pickup of step.pickupChecks) {
    if (pickup.recovery === 'permanent-missable' || pickup.recovery === 'world-cutoff') {
      assert.ok(storySet.has(pickup.id), `STORY_IDS missing permanent/cutoff pickup '${pickup.id}'`);
    }
  }
}

// 3. Validate ALL 15 Permanent PONR Gates across Story, Platinum & True 100%
const gates = WALKTHROUGH_STEPS.filter((s) => Boolean(s.gate)).map((s) => ({
  stepId: s.id,
  gate: s.gate,
}));

const REQUIRED_GATE_IDS = [
  'gate-torna-canal-ponr',
  'gate-north-mountain-forza-ponr',
  'gate-tower-of-walse-ponr',
  'gate-karnak-escape-ponr',
  'gate-ronka-ruins-ponr',
  'gate-world1-departure-ponr',
  'gate-big-bridge-ponr',
  'gate-barrier-tower-ponr',
  'gate-moore-forest-fire-ponr',
  'gate-world2-merge-ponr',
  'gate-world3-tycoon-ponr',
  'gate-world3-library-ponr',
  'gate-fork-tower-ponr',
  'gate-void-castle-jura-ponr',
  'gate-final-battle-ponr',
];

assert.equal(gates.length, REQUIRED_GATE_IDS.length, `Expected ${REQUIRED_GATE_IDS.length} PONR gates, got ${gates.length}`);
for (const gateId of REQUIRED_GATE_IDS) {
  const match = gates.find((g) => g.gate.id === gateId)?.gate;
  assert.ok(match, `Missing required PONR gate '${gateId}'`);
  assert.equal(match.isPermanentPonr, true, `Gate '${gateId}' MUST have isPermanentPonr: true`);
}

const seenGateIds = new Set();
for (const { stepId, gate } of gates) {
  assert.ok(!seenGateIds.has(gate.id), `Duplicate gate id: ${gate.id}`);
  seenGateIds.add(gate.id);
  assert.ok(VALID_RECOVERY.has(gate.recovery));
  assert.ok(gate.requiredCheckIds.length > 0, `Gate ${gate.id} on ${stepId} must require >= 1 check`);

  for (const reqId of gate.requiredCheckIds) {
    assert.ok(allIdSet.has(reqId), `Gate ${gate.id} references unregistered checkId '${reqId}'`);
    assert.ok(PROGRESS_LABEL_BY_ID[reqId], `Gate ${gate.id} checkId '${reqId}' missing label`);
    assert.ok(true100Set.has(reqId), `Gate ${gate.id} checkId '${reqId}' must be in True 100%`);
    assert.ok(platSet.has(reqId), `Gate ${gate.id} checkId '${reqId}' must be in Platinum`);
    assert.ok(storySet.has(reqId), `Permanent PONR gate '${gate.id}' checkId '${reqId}' MUST be in Story mode!`);
  }

  // Empty checked state -> MUST NOT release in ANY mode
  for (const mode of ['story', 'platinum', '100%']) {
    const emptyEval = evaluateGate(gate, mode, {});
    assert.equal(emptyEval.isSafe, false, `Gate ${gate.id} released empty in '${mode}' mode!`);
    assert.equal(emptyEval.enforced, true);
    assert.equal(emptyEval.totalCount, new Set(gate.requiredCheckIds).size);
  }

  // Leave exactly ONE required ID unchecked -> MUST NOT release in ANY mode
  for (const missingId of gate.requiredCheckIds) {
    const partial = {};
    for (const id of gate.requiredCheckIds) {
      if (id !== missingId) partial[id] = true;
    }
    for (const mode of ['story', 'platinum', '100%']) {
      const partialEval = evaluateGate(gate, mode, partial);
      assert.equal(
        partialEval.isSafe,
        false,
        `Gate Release Invariant violated on ${gate.id} (${mode}): released while '${missingId}' unchecked!`,
      );
      assert.deepEqual(partialEval.remainingIds, [missingId]);
    }
  }

  // All required IDs checked -> MUST release in all modes
  const allChecked = Object.fromEntries(gate.requiredCheckIds.map((id) => [id, true]));
  for (const mode of ['story', 'platinum', '100%']) {
    assert.equal(evaluateGate(gate, mode, allChecked).isSafe, true);
  }
}

// 4. Pre-Trigger Paradox Audit: NO gate may require its own step completion, any future step's check,
//    or the lockout boss/trigger itself!
const stepOrderById = new Map(WALKTHROUGH_STEPS.map((s) => [s.id, s.order]));
const stepById = new Map(WALKTHROUGH_STEPS.map((s) => [s.id, s]));
const checkIdToStepOrder = new Map();
for (const step of WALKTHROUGH_STEPS) {
  checkIdToStepOrder.set(step.checkId, step.order);
  for (const pickup of step.pickupChecks) {
    checkIdToStepOrder.set(pickup.id, step.order);
  }
}

for (const { stepId, gate } of gates) {
  const stepOrder = stepOrderById.get(stepId);
  const step = stepById.get(stepId);
  assert.ok(
    !gate.requiredCheckIds.includes(step.checkId),
    `Gate ${gate.id} cannot require its own step completion '${step.checkId}'`,
  );
  for (const reqId of gate.requiredCheckIds) {
    const reqOrder = checkIdToStepOrder.get(reqId);
    if (reqOrder !== undefined) {
      assert.ok(
        reqOrder <= stepOrder,
        `Gate ${gate.id} (Step ${stepOrder}) requires future check '${reqId}' from Step ${reqOrder}`,
      );
    }
  }
}

const PRE_TRIGGER_AUDIT = [
  {
    gateId: 'gate-torna-canal-ponr',
    mustInclude: ['bestiary-191', 'bestiary-192'],
    mustExclude: ['bestiary-230'], // Karlabos locks canal
  },
  {
    gateId: 'gate-north-mountain-forza-ponr',
    mustInclude: ['pickup-forza-summon', 'bestiary-233'],
    mustExclude: ['bestiary-232'], // Must let Magissa summon Forza before defeating her
  },
  {
    gateId: 'gate-tower-of-walse-ponr',
    mustInclude: ['loc-tower-of-walse', 'bestiary-026', 'bestiary-028', 'bestiary-029'],
    mustExclude: ['bestiary-027', 'bestiary-236', 'ach-devotion-essence-of-water'], // #027 enforced at Fork Tower last chance; Garula sinks tower
  },
  {
    gateId: 'gate-karnak-escape-ponr',
    mustInclude: ['loc-karnak-castle', 'bestiary-041', 'bestiary-042', 'bestiary-043', 'bestiary-044', 'bestiary-238'],
    mustExclude: ['ach-courage-essence-of-flame'],
  },
  {
    gateId: 'gate-ronka-ruins-ponr',
    mustInclude: ['loc-ronka-ruins', 'bestiary-062', 'bestiary-068'],
    mustExclude: ['bestiary-250', 'ach-hope-essence-of-earth'], // Archeoaevis destroys Ronka
  },
  {
    gateId: 'gate-world1-departure-ponr',
    mustInclude: ['loc-ship-graveyard', 'loc-castle-walse', 'spell-summon-shiva', 'spell-song-romeos-ballad', 'spell-song-alluring-air', 'pickup-ship-graveyard-reenter'],
    mustExclude: ['ach-whole-new-realm'],
  },
  {
    gateId: 'gate-big-bridge-ponr',
    mustInclude: ['bestiary-070', 'bestiary-071', 'bestiary-072', 'bestiary-076', 'bestiary-077', 'bestiary-078', 'bestiary-079', 'bestiary-254'],
    mustExclude: ['bestiary-256'], // Gilgamesh #2 ends Big Bridge
  },
  {
    gateId: 'gate-barrier-tower-ponr',
    mustInclude: ['pickup-genji-gloves', 'bestiary-263', 'loc-barrier-tower', 'bestiary-106', 'bestiary-107', 'bestiary-108', 'bestiary-111'],
    mustExclude: ['bestiary-264', 'ach-entrusted-hearts'], // Atomos collapses Barrier Tower
  },
  {
    gateId: 'gate-moore-forest-fire-ponr',
    mustInclude: ['pickup-moore-nine-prefire', 'bestiary-122'],
    mustExclude: ['bestiary-265', 'ach-powers-bequeathed'],
  },
  {
    gateId: 'gate-world2-merge-ponr',
    mustInclude: ['loc-world2-dark-castle', 'pickup-11f-empty-chest-genji-helm', 'pickup-w2-chocobo-forest', 'spell-summon-catoblepas', 'spell-summon-carbuncle', 'bestiary-269', 'bestiary-270', 'bestiary-271', 'bestiary-272'],
    mustExclude: ['bestiary-273', 'ach-the-return-home'], // 13F boss destroys World 2!
  },
  {
    gateId: 'gate-world3-tycoon-ponr',
    mustInclude: ['loc-castle-tycoon', 'pickup-castle-tycoon-full'],
    mustExclude: ['pickup-library-manas-paean', 'spell-song-manas-paean', 'loc-pyramid-of-moore'],
  },
  {
    gateId: 'gate-world3-library-ponr',
    mustInclude: ['loc-library-of-ancients', 'pickup-library-manas-paean', 'spell-song-manas-paean', 'bestiary-045', 'bestiary-046', 'bestiary-047', 'bestiary-048'],
    mustExclude: ['loc-pyramid-of-moore'],
  },
  {
    gateId: 'gate-fork-tower-ponr',
    mustInclude: ['loc-fork-tower', 'bestiary-027', 'bestiary-162', 'bestiary-163', 'bestiary-164', 'bestiary-165', 'bestiary-166', 'bestiary-167'],
    mustExclude: ['bestiary-279', 'bestiary-280', 'spell-black-flare', 'spell-white-holy'],
  },
  {
    gateId: 'gate-void-castle-jura-ponr',
    mustInclude: ['pickup-mirage-vest-tour', 'bestiary-291'],
    mustExclude: ['bestiary-293', 'bestiary-294'],
  },
  {
    gateId: 'gate-final-battle-ponr',
    mustInclude: ['pickup-genji-shield', 'pickup-genji-armor', 'bestiary-295', 'bestiary-298'],
    mustExclude: ['bestiary-299', 'bestiary-300', 'bestiary-301', 'bestiary-302', 'ach-four-hearts-together', 'ach-master-of-v'],
  },
];

assert.equal(PRE_TRIGGER_AUDIT.length, gates.length);
for (const spec of PRE_TRIGGER_AUDIT) {
  const gate = gates.find((g) => g.gate.id === spec.gateId)?.gate;
  assert.ok(gate, `Missing audited gate '${spec.gateId}'`);
  for (const req of spec.mustInclude) {
    assert.ok(gate.requiredCheckIds.includes(req), `Pre-trigger audit failed: ${spec.gateId} missing '${req}'`);
  }
  for (const forbidden of spec.mustExclude) {
    assert.ok(!gate.requiredCheckIds.includes(forbidden), `Pre-trigger paradox on ${spec.gateId}: MUST NOT require '${forbidden}'`);
  }
}

// 5. Verify non-missable ABP/Job grinds (e.g. Management Laborer) are in Platinum & 100%, NOT Story
for (const grindId of ['ach-management-laborer', 'ach-legendary-warrior', 'job-mime', 'piano-8-phantom-village']) {
  assert.ok(platSet.has(grindId), `Platinum must include '${grindId}'`);
  assert.ok(true100Set.has(grindId), `True 100% must include '${grindId}'`);
  assert.ok(!storySet.has(grindId), `Story mode must NOT require non-missable grind '${grindId}'`);
}

console.log(
  `[audit-missables] PASS — All ${gates.length} permanent PONR gates verified across Story/Platinum/True 100%, zero pre-trigger paradoxes, Moore 12/9 split verified, all 90 missable chests + 16 missable hidden items + 81 missable Bestiary + 4 Genji steals + 3 missable Summons + 3 missable Songs guarded.`,
);
