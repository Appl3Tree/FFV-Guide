import { useId } from 'react';
import { TOTAL_MASTER_ABP } from '../../data/jobsAndAbilities';
import type { JobClassEntry } from '../../types/guide';

const US_NUMBER = new Intl.NumberFormat('en-US');

interface CrystalJobMatrixSchematicProps {
  jobs: readonly JobClassEntry[];
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  selectedJobId?: string | null;
  onSelectJob: (jobId: string) => void;
}

const CRYSTAL_ROWS: readonly {
  crystal: JobClassEntry['crystal'];
  label: string;
  safeLabel: string;
  orbClass: string;
  y: number;
}[] = [
  {
    crystal: 'Starter',
    label: 'Starter (1)',
    safeLabel: 'Starter (1)',
    orbClass: 'svg-crystal-starter',
    y: 82,
  },
  {
    crystal: 'Wind Crystal',
    label: 'Wind Crystal (6)',
    safeLabel: 'Wind Crystal (6)',
    orbClass: 'svg-crystal-wind',
    y: 162,
  },
  {
    crystal: 'Water Crystal',
    label: 'Water Crystal (5)',
    safeLabel: 'Water Crystal (5)',
    orbClass: 'svg-crystal-water',
    y: 244,
  },
  {
    crystal: 'Fire Crystal',
    label: 'Fire Crystal (5)',
    safeLabel: 'Fire Crystal (5)',
    orbClass: 'svg-crystal-fire',
    y: 326,
  },
  {
    crystal: 'Earth Crystal',
    label: 'Earth Crystal (4)',
    safeLabel: 'Earth Crystal (4)',
    orbClass: 'svg-crystal-earth',
    y: 408,
  },
  {
    crystal: 'Sunken Walse',
    label: 'Sunken Walse (1)',
    safeLabel: 'Secret Shard (1)',
    orbClass: 'svg-crystal-mime',
    y: 490,
  },
];

const CARD_AREA_X = 160;
const CARD_AREA_W = 796;
const ROW_H = 72;
const CARD_GAP = 8;
const MAX_SINGLE_JOB_ABP = 1159;

function topStatHint(job: JobClassEntry): string {
  const { str, agi, sta, mag } = job.statMods;
  const entries: readonly [string, number][] = [
    ['STR', str],
    ['AGI', agi],
    ['STA', sta],
    ['MAG', mag],
  ];
  let best = entries[0];
  for (const pair of entries) {
    if (pair[1] > best[1]) best = pair;
  }
  return `Peak: ${best[0]} ${best[1]}`;
}

export function CrystalJobMatrixSchematic({
  jobs,
  checked,
  spoilerSafe,
  selectedJobId,
  onSelectJob,
}: CrystalJobMatrixSchematicProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const crystalGradId = `${uid}-crystal-grad`;

  const masteredCount = jobs.filter((j) => Boolean(checked[j.checkId])).length;
  const masteredAbp = jobs.reduce(
    (sum, j) => sum + (checked[j.checkId] ? j.totalAbp : 0),
    0,
  );
  const progressRatio = Math.min(1, masteredAbp / Math.max(TOTAL_MASTER_ABP, 1));
  const meterW = Math.round(510 * progressRatio);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 980 626"
        className="h-auto w-full min-w-[720px] select-none"
        role="group"
        aria-label={`Interactive 22-Job Pixel Remaster Crystal Mastery Matrix totaling ${US_NUMBER.format(TOTAL_MASTER_ABP)} ABP for Management Laborer`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={crystalGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="33%" stopColor="#0284c7" />
            <stop offset="66%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>

        {/* Outer Observatory Plate */}
        <rect
          x="6"
          y="6"
          width="968"
          height="614"
          rx="12"
          strokeWidth="2.2"
          className="svg-bg-plate"
        />
        <rect
          x="12"
          y="12"
          width="956"
          height="602"
          rx="9"
          strokeWidth="1.2"
          className="svg-bg-inner"
        />

        {/* Header */}
        <text x="28" y="38" fontSize="14.2" className="svg-title">
          22-JOB FOUR-CRYSTAL MASTERY &amp; INHERITANCE MATRIX
        </text>
        <text x="952" y="38" fontSize="10.8" textAnchor="end" className="svg-mono">
          {US_NUMBER.format(TOTAL_MASTER_ABP)} ABP SINGLE-CHARACTER TOTAL
        </text>
        <text x="28" y="56" fontSize="10.8" className="svg-subtitle">
          Management Laborer requires all 22 jobs mastered on ONE character · PR Dragoon Jump = 10
          ABP (560 total) · Click any job to inspect
        </text>
        <line
          x1="28"
          y1="68"
          x2="952"
          y2="68"
          stroke={`url(#${crystalGradId})`}
          strokeWidth="2.2"
        />

        {/* 6 Crystal Unlock Rows */}
        {CRYSTAL_ROWS.map((band) => {
          const bandJobs = jobs.filter((j) => j.crystal === band.crystal);
          const bandAbp = bandJobs.reduce((sum, j) => sum + j.totalAbp, 0);
          const bandDone = bandJobs.filter((j) => Boolean(checked[j.checkId])).length;
          const isSingleCardRow = band.crystal === 'Starter' || band.crystal === 'Sunken Walse';
          const count = Math.max(bandJobs.length, 1);
          const cardW = isSingleCardRow
            ? 248
            : Math.floor((CARD_AREA_W - CARD_GAP * (count - 1)) / count);

          return (
            <g key={band.crystal}>
              {/* Left Band Label Plate */}
              <rect
                x="24"
                y={band.y}
                width="128"
                height={ROW_H}
                rx="7"
                strokeWidth="1.2"
                className="svg-tier-band"
              />
              <circle cx="38" cy={band.y + 22} r="5" className={band.orbClass} />
              <text x="49" y={band.y + 26} fontSize="10.2" className="svg-label">
                {spoilerSafe ? band.safeLabel : band.label}
              </text>
              <text x="34" y={band.y + 45} fontSize="9.4" className="svg-mono">
                {bandAbp === 0 ? 'Auto-Master' : `${US_NUMBER.format(bandAbp)} ABP`}
              </text>
              <text x="34" y={band.y + 60} fontSize="8.8" className="svg-subtitle">
                {bandDone} / {bandJobs.length} mastered
              </text>

              {/* Job Cards in Band */}
              {bandJobs.map((job, idx) => {
                const x = CARD_AREA_X + idx * (cardW + CARD_GAP);
                const isDone = Boolean(checked[job.checkId]);
                const isSelected = selectedJobId === job.id;
                const boxClass = isSelected
                  ? 'svg-node-box svg-node-active'
                  : isDone
                    ? 'svg-node-box svg-node-done'
                    : 'svg-node-box';
                const barTrackW = Math.max(24, cardW - 20);
                const barFillW =
                  job.totalAbp === 0
                    ? isDone
                      ? barTrackW
                      : Math.round(barTrackW * 0.15)
                    : Math.max(6, Math.round((job.totalAbp / MAX_SINGLE_JOB_ABP) * barTrackW));
                const nameFontSize = count >= 6 ? '10.6' : '11.4';

                return (
                  <g
                    key={job.id}
                    role="button"
                    tabIndex={0}
                    className="svg-node-btn"
                    aria-label={`Inspect ${job.name} (${band.safeLabel}, ${job.totalAbp} ABP${isDone ? ', mastered' : ''})`}
                    onClick={() => onSelectJob(job.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectJob(job.id);
                      }
                    }}
                  >
                    <title>
                      {`${job.name} — ${job.totalAbp} ABP (${job.abpLevels.length} levels) · STR ${job.statMods.str} / AGI ${job.statMods.agi} / STA ${job.statMods.sta} / MAG ${job.statMods.mag}`}
                    </title>

                    <rect
                      x={x}
                      y={band.y}
                      width={cardW}
                      height={ROW_H}
                      rx="7"
                      strokeWidth={isSelected ? '2.4' : '1.4'}
                      className={boxClass}
                    />

                    <text x={x + 10} y={band.y + 20} fontSize={nameFontSize} className="svg-label">
                      {job.name}
                    </text>

                    <text x={x + 10} y={band.y + 38} fontSize="9.4" className="svg-mono">
                      {job.totalAbp === 0 ? '0 ABP' : `${US_NUMBER.format(job.totalAbp)} ABP`}
                    </text>
                    <text
                      x={x + cardW - 10}
                      y={band.y + 38}
                      fontSize="8.8"
                      textAnchor="end"
                      className="svg-subtitle"
                    >
                      {isDone ? 'MASTER' : `${job.abpLevels.length} Lv`}
                    </text>

                    {/* Proportional ABP Bar */}
                    <rect
                      x={x + 10}
                      y={band.y + 46}
                      width={barTrackW}
                      height="5.5"
                      rx="2.75"
                      className="svg-abp-track"
                    />
                    <rect
                      x={x + 10}
                      y={band.y + 46}
                      width={barFillW}
                      height="5.5"
                      rx="2.75"
                      className={isDone ? 'svg-abp-fill-done' : 'svg-abp-fill'}
                    />

                    <text x={x + 10} y={band.y + 64} fontSize="8.6" className="svg-subtitle">
                      {job.totalAbp === 0
                        ? 'Auto-master @ 21/21'
                        : job.id === 'job-mime'
                          ? spoilerSafe
                            ? '3 Slots · Secret Tower'
                            : '3 Slots · Gogo Fight'
                          : topStatHint(job)}
                    </text>
                  </g>
                );
              })}

              {/* Starter Row Right Companion Card: Freelancer & Mime Inheritance Summary */}
              {band.crystal === 'Starter' && (
                <g aria-hidden="true">
                  <rect
                    x="418"
                    y={band.y}
                    width="538"
                    height={ROW_H}
                    rx="7"
                    strokeWidth="1.2"
                    className="svg-tier-band"
                  />
                  <text x="432" y={band.y + 20} fontSize="9.8" className="svg-mono">
                    FREELANCER &amp; MIME INHERITANCE CEILING (PR 22-JOB MAX)
                  </text>
                  <text x="432" y={band.y + 39} fontSize="11" className="svg-label">
                    STR 50 (Monk) · AGI 40 (Thief) · STA 50 (Monk) · MAG 57 (Summoner)
                  </text>
                  <text x="432" y={band.y + 57} fontSize="9.0" className="svg-subtitle">
                    Inherits Dual-Wield, Barehanded, Counter, Shirahadori, Pharmacology (no
                    Berserk/HP/MP%)
                  </text>
                </g>
              )}

              {/* Mime Row Right Companion Card: Single-Character Management Laborer Meter */}
              {band.crystal === 'Sunken Walse' && (
                <g aria-hidden="true">
                  <rect
                    x="418"
                    y={band.y}
                    width="538"
                    height={ROW_H}
                    rx="7"
                    strokeWidth="1.2"
                    className="svg-tier-band"
                  />
                  <text x="432" y={band.y + 21} fontSize="9.4" className="svg-mono">
                    MANAGEMENT LABORER (ONE CHARACTER · 22 JOBS)
                  </text>
                  <text x="942" y={band.y + 21} fontSize="10.0" textAnchor="end" className="svg-label">
                    {masteredCount} / {jobs.length} Jobs · {US_NUMBER.format(masteredAbp)} /{' '}
                    {US_NUMBER.format(TOTAL_MASTER_ABP)} ABP
                  </text>
                  <rect
                    x="432"
                    y={band.y + 33}
                    width="510"
                    height="10"
                    rx="5"
                    className="svg-abp-track"
                  />
                  {meterW > 0 && (
                    <rect
                      x="432"
                      y={band.y + 33}
                      width={meterW}
                      height="10"
                      rx="5"
                      className="svg-abp-fill-done"
                    />
                  )}
                  <text x="432" y={band.y + 60} fontSize="9.0" className="svg-subtitle">
                    Top ABP farms: Bal B2 Objet d&apos;Art (4–8) · Final Area Movers (199) ·
                    Phoenix Magic Pots (100)
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Legend Strip */}
        <line
          x1="28"
          y1="576"
          x2="952"
          y2="576"
          strokeWidth="1"
          className="svg-accent-stroke"
          opacity="0.55"
        />
        <rect
          x="28"
          y="589"
          width="14"
          height="14"
          rx="3"
          strokeWidth="1.4"
          className="svg-node-done"
        />
        <text x="48" y="600" fontSize="10.2" className="svg-subtitle">
          Mastered Job
        </text>
        <rect
          x="148"
          y="589"
          width="14"
          height="14"
          rx="3"
          strokeWidth="1.8"
          className="svg-node-active"
        />
        <text x="168" y="600" fontSize="10.2" className="svg-subtitle">
          Selected Job Details
        </text>
        <text x="952" y="600" fontSize="10" textAnchor="end" className="svg-mono">
          BAR WIDTH SCALES TO RED MAGE MAX (1,159 ABP)
        </text>
      </svg>
    </div>
  );
}
