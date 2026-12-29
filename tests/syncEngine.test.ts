import { describe, expect, it } from 'vitest';
import {
  createDefaultState,
  MAX_CHECKED_KEYS,
  MAX_NOTES_LENGTH,
  sanitizeState,
} from '../src/lib/storage';
import { JOB_CLASSES } from '../src/data/jobsAndAbilities';
import { applyFreelancerAutoSync } from '../src/hooks/useGuideProgress';
import {
  buildSyncConflict,
  drainSingleFlightWrites,
  hashState,
  hasMeaningfulProgress,
  isSameProgress,
  mergeStates,
  runSessionScopedWrite,
  shouldDrainCloudWrite,
  shouldPushLocalPreferences,
  statesDiffer,
  type ConditionalWriteResult,
  type WriteSessionOwner,
} from '../src/lib/syncEngine';

describe('FF V syncEngine hashing, conflict diffing, and deterministic merge', () => {
  it('hashes states canonically independent of checked key insertion order and updatedAt', () => {
    const a = sanitizeState({
      checked: { 'step-03': true, 'step-01': true, 'bestiary-001': true },
      preferences: {
        theme: 'dark',
        spoilerSafe: true,
        platform: 'pixel-remaster',
      },
      notes: 'Learn Mighty Guard from Stingray in World 3 ocean with Control',
      updatedAt: 1000,
    });
    const b = sanitizeState({
      checked: {
        'bestiary-001': true,
        'step-01': true,
        'step-03': true,
        'step-99': false,
      },
      preferences: {
        theme: 'dark',
        spoilerSafe: true,
        platform: 'pixel-remaster',
      },
      notes: 'Learn Mighty Guard from Stingray in World 3 ocean with Control',
      updatedAt: 999_999,
    });

    expect(hashState(a)).toBe(hashState(b));
    expect(statesDiffer(a, b)).toBe(false);
  });

  it('detects differences across checked items, notes, and preferences (including both platforms)', () => {
    const base = createDefaultState();

    const diffChecked = sanitizeState({
      ...base,
      checked: { 'step-01': true },
    });
    const diffNotes = sanitizeState({
      ...base,
      notes: 'Master all 22 jobs on Bartz (12,583 ABP) for Management Laborer',
    });
    const diffTheme = sanitizeState({
      ...base,
      preferences: { ...base.preferences, theme: 'light' },
    });
    const diffSpoiler = sanitizeState({
      ...base,
      preferences: { ...base.preferences, spoilerSafe: false },
    });
    const diffPlatformGba = sanitizeState({
      ...base,
      preferences: { ...base.preferences, platform: 'gba-advance' },
    });

    expect(statesDiffer(base, diffChecked)).toBe(true);
    expect(statesDiffer(base, diffNotes)).toBe(true);
    expect(statesDiffer(base, diffTheme)).toBe(true);
    expect(statesDiffer(base, diffSpoiler)).toBe(true);
    expect(statesDiffer(base, diffPlatformGba)).toBe(true);

    // Preference-only differences keep isSameProgress true so UI toggles never raise false checklist conflicts.
    expect(isSameProgress(base, diffTheme)).toBe(true);
    expect(isSameProgress(base, diffSpoiler)).toBe(true);
    expect(isSameProgress(base, diffPlatformGba)).toBe(true);
    expect(isSameProgress(base, diffChecked)).toBe(false);
    expect(isSameProgress(base, diffNotes)).toBe(false);

    expect(hasMeaningfulProgress(base)).toBe(false);
    expect(hasMeaningfulProgress(diffTheme)).toBe(false);
    expect(hasMeaningfulProgress(diffChecked)).toBe(true);
    expect(hasMeaningfulProgress(diffNotes)).toBe(true);
  });

  it('builds sorted, sanitized SyncConflict diffs with exact onlyLocalIds and onlyCloudIds', () => {
    const local = sanitizeState({
      checked: {
        'step-04': true,
        'step-01': true,
        'bestiary-299': true,
        'step-02': true,
      },
      notes: 'Local note',
      updatedAt: 2000,
    });
    const cloud = sanitizeState({
      checked: {
        'step-01': true,
        'step-05': true,
        'bestiary-047': true,
        'step-02': true,
      },
      notes: 'Cloud note',
      updatedAt: 3000,
    });

    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.onlyLocalIds).toEqual(['bestiary-299', 'step-04']);
    expect(conflict.onlyCloudIds).toEqual(['bestiary-047', 'step-05']);
    expect(conflict.localState).toEqual(local);
    expect(conflict.cloudState).toEqual(cloud);
  });

  it('merges checked maps by union, preserves local UI preferences, stamps fresh updatedAt, and deduplicates or combines notes safely', () => {
    const beforeMerge = Date.now();
    const local = sanitizeState({
      checked: { 'step-01': true, 'step-02': true, 'chest-karnak-castle': true },
      preferences: {
        theme: 'light',
        spoilerSafe: true,
        platform: 'pixel-remaster',
      },
      notes: 'Swept Karnak Castle 15 chests and beat Iron Claw within 10 minutes',
      updatedAt: 5000,
    });
    const cloud = sanitizeState({
      checked: { 'step-01': true, 'step-03': true, 'bestiary-299': true },
      preferences: {
        theme: 'dark',
        spoilerSafe: false,
        platform: 'gba-advance',
      },
      notes: 'Stole Genji Helm from Gilgamesh in Castle Exdeath 11F and cleared Omega #299',
      updatedAt: 8000,
    });

    const merged = mergeStates(local, cloud);
    expect(merged.schemaVersion).toBe(2);
    expect(merged.guideSlug).toBe('ff5');
    expect(merged.checked).toEqual({
      'step-01': true,
      'step-02': true,
      'step-03': true,
      'chest-karnak-castle': true,
      'bestiary-299': true,
    });
    expect(merged.preferences).toEqual(local.preferences);
    expect(merged.notes).toBe(
      'Swept Karnak Castle 15 chests and beat Iron Claw within 10 minutes\n---\nStole Genji Helm from Gilgamesh in Castle Exdeath 11F and cleared Omega #299',
    );
    expect(merged.updatedAt).toBeGreaterThanOrEqual(beforeMerge);

    // Identical notes are not duplicated on merge.
    const sameNoteMerged = mergeStates(
      { ...local, notes: 'Same note' },
      { ...cloud, notes: '  Same note  ' },
    );
    expect(sameNoteMerged.notes).toBe('Same note');

    // Empty local note takes cloud note cleanly without separator.
    const emptyLocalMerged = mergeStates(
      { ...local, notes: '' },
      { ...cloud, notes: 'Cloud only' },
    );
    expect(emptyLocalMerged.notes).toBe('Cloud only');
  });

  it('caps merged notes at MAX_NOTES_LENGTH and merged checked keys at MAX_CHECKED_KEYS', () => {
    const localChecked: Record<string, boolean> = {};
    const cloudChecked: Record<string, boolean> = {};
    for (let i = 0; i < 1500; i += 1) {
      localChecked[`local-${i}`] = true;
      cloudChecked[`cloud-${i}`] = true;
    }

    const local = sanitizeState({
      checked: localChecked,
      notes: 'L'.repeat(6000),
      updatedAt: 100,
    });
    const cloud = sanitizeState({
      checked: cloudChecked,
      notes: 'C'.repeat(6000),
      updatedAt: 200,
    });

    const merged = mergeStates(local, cloud);
    expect(Object.keys(merged.checked).length).toBeLessThanOrEqual(
      MAX_CHECKED_KEYS,
    );
    expect(merged.notes.length).toBeLessThanOrEqual(MAX_NOTES_LENGTH);
    expect(merged.notes).toContain('L');
    expect(merged.notes).toContain('C');
    expect(merged.notes).toContain('\n---\n');
  });

  it('evaluates shouldDrainCloudWrite across hash mismatches and queued writes', () => {
    expect(shouldDrainCloudWrite('hash-a', 'hash-a', false)).toBe(false);
    expect(shouldDrainCloudWrite('hash-b', 'hash-a', false)).toBe(true);
    expect(shouldDrainCloudWrite('hash-a', 'hash-a', true)).toBe(true);
    expect(shouldDrainCloudWrite('hash-a', null, false)).toBe(true);
  });

  it('drains a second edit queued while an already-synced transaction is in flight without dropping it', async () => {
    const initial = createDefaultState();
    const firstEdit = sanitizeState({
      ...initial,
      checked: { 'step-01-tycoon-meteor': true },
      updatedAt: 1000,
    });
    const secondEdit = sanitizeState({
      ...firstEdit,
      checked: {
        'step-01-tycoon-meteor': true,
        'loc-karnak-castle': true,
      },
      updatedAt: 2000,
    });

    const initialHash = hashState(initial);
    const firstHash = hashState(firstEdit);
    const secondHash = hashState(secondEdit);

    let currentState = firstEdit;
    let lastSyncedHash: string | null = initialHash;
    let writePending = false;
    const statusHistory: string[] = [];
    const writeCalls: Array<{
      snapshotHash: string;
      expectedRemoteHash: string | null;
    }> = [];

    let resolveFirstTx!: (res: ConditionalWriteResult) => void;
    let markFirstTxEntered!: () => void;
    const waitFirstTxEntered = new Promise<void>((resolve) => {
      markFirstTxEntered = resolve;
    });

    const drainPromise = drainSingleFlightWrites({
      canContinue: () => true,
      isStale: () => false,
      getState: () => currentState,
      getLastSyncedHash: () => lastSyncedHash,
      setLastSyncedHash: (h) => {
        lastSyncedHash = h;
      },
      consumeWritePending: () => {
        writePending = false;
      },
      isWritePending: () => writePending,
      writeConditional: async (snapshot, expectedRemoteHash) => {
        const snapshotHash = hashState(snapshot);
        writeCalls.push({ snapshotHash, expectedRemoteHash });
        if (writeCalls.length === 1) {
          markFirstTxEntered();
          return new Promise<ConditionalWriteResult>((resolve) => {
            resolveFirstTx = resolve;
          });
        }
        return { status: 'saved', hash: snapshotHash };
      },
      onSyncing: () => statusHistory.push('syncing'),
      onSynced: () => statusHistory.push('synced'),
      onConflict: () => statusHistory.push('conflict'),
      onError: () => statusHistory.push('error'),
    });

    // Wait until the first transaction is actively in flight
    await waitFirstTxEntered;

    // Queue a second edit while the first transaction is unresolved
    currentState = secondEdit;
    writePending = true;

    // First transaction settles as 'already-synced' (remote already matched firstEdit)
    resolveFirstTx({ status: 'already-synced', remoteHash: firstHash });

    await drainPromise;

    // Second edit MUST NOT be dropped: drainer loops with updated expectedRemoteHash = firstHash
    expect(writeCalls).toEqual([
      { snapshotHash: firstHash, expectedRemoteHash: initialHash },
      { snapshotHash: secondHash, expectedRemoteHash: firstHash },
    ]);
    expect(lastSyncedHash).toBe(secondHash);
    expect(writePending).toBe(false);
    // Must not falsely flip to 'synced' before draining the queued second edit
    expect(statusHistory).toEqual(['syncing', 'syncing', 'synced']);
  });

  it('settles cleanly without extra write when already-synced resolves with no concurrent changes or reverted edit', async () => {
    const initial = createDefaultState();
    const editA = sanitizeState({
      ...initial,
      checked: { 'step-01-tycoon-meteor': true },
    });
    const editAHash = hashState(editA);

    let currentState = editA;
    let lastSyncedHash: string | null = hashState(initial);
    let writePending = false;
    let calls = 0;
    const statuses: string[] = [];

    let resolveTx!: (res: ConditionalWriteResult) => void;
    let markEntered!: () => void;
    const entered = new Promise<void>((resolve) => {
      markEntered = resolve;
    });

    const p = drainSingleFlightWrites({
      canContinue: () => true,
      isStale: () => false,
      getState: () => currentState,
      getLastSyncedHash: () => lastSyncedHash,
      setLastSyncedHash: (h) => {
        lastSyncedHash = h;
      },
      consumeWritePending: () => {
        writePending = false;
      },
      isWritePending: () => writePending,
      writeConditional: async () => {
        calls += 1;
        markEntered();
        return new Promise<ConditionalWriteResult>((resolve) => {
          resolveTx = resolve;
        });
      },
      onSyncing: () => statuses.push('syncing'),
      onSynced: () => statuses.push('synced'),
      onConflict: () => statuses.push('conflict'),
      onError: () => statuses.push('error'),
    });

    await entered;
    // Simulate edit-and-revert leaving writePending=true while hash equals editAHash
    currentState = editA;
    writePending = true;
    resolveTx({ status: 'already-synced', remoteHash: editAHash });

    await p;
    expect(calls).toBe(1);
    expect(lastSyncedHash).toBe(editAHash);
    expect(writePending).toBe(false);
    expect(statuses).toEqual(['syncing', 'synced']);
  });

  it('scopes the single-flight write lock to (uid, gen) so session switches never drop or stall new-user writes', async () => {
    const lock = {
      inFlight: { current: false },
      pending: { current: false },
      activePromise: { current: null as Promise<void> | null },
      activeOwner: { current: null as WriteSessionOwner | null },
    };

    let currentSession: WriteSessionOwner = { uid: 'uidA', gen: 1 };
    const drainedSessions: string[] = [];

    let markUserAStarted!: () => void;
    const userAStarted = new Promise<void>((resolve) => {
      markUserAStarted = resolve;
    });
    let releaseUserA!: () => void;
    const userAGate = new Promise<void>((resolve) => {
      releaseUserA = resolve;
    });

    // User A starts a slow cloud write
    const writeA = runSessionScopedWrite(
      lock,
      { uid: 'uidA', gen: 1 },
      () => currentSession.uid === 'uidA' && currentSession.gen === 1,
      async () => {
        drainedSessions.push('uidA:1:start');
        markUserAStarted();
        await userAGate;
        drainedSessions.push('uidA:1:end');
      },
    );

    await userAStarted;

    // Session switches to User B (gen=2) while User A's write is still in flight
    currentSession = { uid: 'uidB', gen: 2 };
    lock.pending.current = false;

    const writeB1 = runSessionScopedWrite(
      lock,
      { uid: 'uidB', gen: 2 },
      () => currentSession.uid === 'uidB' && currentSession.gen === 2,
      async () => {
        drainedSessions.push('uidB:2');
      },
    );

    // A second concurrent call for User B waits and coalesces cleanly instead of running twice
    const writeB2 = runSessionScopedWrite(
      lock,
      { uid: 'uidB', gen: 2 },
      () => currentSession.uid === 'uidB' && currentSession.gen === 2,
      async () => {
        drainedSessions.push('uidB:2:duplicate');
      },
    );

    releaseUserA();
    await Promise.all([writeA, writeB1, writeB2]);

    // User B's write MUST execute after User A settles, never piggybacking/dropping on stale uidA
    expect(drainedSessions).toEqual(['uidA:1:start', 'uidA:1:end', 'uidB:2']);
    expect(lock.inFlight.current).toBe(false);
    expect(lock.activePromise.current).toBeNull();
    expect(lock.activeOwner.current).toBeNull();
  });

  it('guards against stale local UID caches overwriting newer cloud preferences when progress matches', () => {
    // Unchanged stale local cache (older or equal timestamp) MUST NOT push over newer cloud prefs
    expect(shouldPushLocalPreferences(false, true, 1000, 2000)).toBe(false);
    expect(shouldPushLocalPreferences(false, true, 2000, 2000)).toBe(false);
    // Fresh device with no UID cache MUST NOT push
    expect(shouldPushLocalPreferences(false, false, 5000, 1000)).toBe(false);
    // Offline local edit on existing UID cache (newer timestamp) SHOULD push
    expect(shouldPushLocalPreferences(false, true, 3000, 2000)).toBe(true);
    // Local edit made while cloud was loading (wasDirty=true) MUST push
    expect(shouldPushLocalPreferences(true, false, 1000, 2000)).toBe(true);
  });

  it('auto-syncs job-freelancer mastery when all 21 leveled jobs are checked or any leveled job is unchecked', () => {
    const leveledIds = JOB_CLASSES.filter((j) => j.totalAbp > 0).map((j) => j.checkId);
    expect(leveledIds).toHaveLength(21);

    const checked: Record<string, boolean> = {};
    for (const id of leveledIds.slice(0, 20)) {
      checked[id] = true;
    }
    applyFreelancerAutoSync(checked, [leveledIds[19]!]);
    expect(checked['job-freelancer']).toBeUndefined();

    // Master the 21st leveled job -> Freelancer auto-masters
    checked[leveledIds[20]!] = true;
    applyFreelancerAutoSync(checked, [leveledIds[20]!]);
    expect(checked['job-freelancer']).toBe(true);

    // Unchecking any leveled job while Freelancer is mastered clears Freelancer
    delete checked['job-knight'];
    applyFreelancerAutoSync(checked, ['job-knight']);
    expect(checked['job-freelancer']).toBeUndefined();

    // Touching non-job IDs does not mutate job-freelancer
    checked['job-freelancer'] = true;
    checked['piano-1-tule'] = true;
    applyFreelancerAutoSync(checked, ['piano-1-tule']);
    expect(checked['job-freelancer']).toBe(true);
  });
});
