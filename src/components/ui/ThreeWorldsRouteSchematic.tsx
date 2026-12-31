import { useId } from 'react';
import {
  TOTAL_CHESTS,
  TOTAL_HIDDEN_ITEMS,
  TOTAL_MISSABLE_CHESTS,
  TOTAL_MISSABLE_HIDDEN,
} from '../../data/walkthrough';
import type { WalkthroughStep, WorldTag } from '../../types/guide';

interface ThreeWorldsRouteSchematicProps {
  steps: readonly WalkthroughStep[];
  checked: Record<string, boolean>;
  activeStepId?: string;
  spoilerSafe: boolean;
  onSelectStep: (stepId: string) => void;
}

const NODE_W = 166;
const NODE_H = 74;
const COL_XS = [28, 217, 406, 595, 784] as const;
const ROW_YS = [90, 192, 294, 396, 498] as const;

function worldOrbClass(tag: WorldTag): string {
  switch (tag) {
    case 'world-2':
      return 'svg-world-2';
    case 'world-3':
      return 'svg-world-3';
    case 'rift':
      return 'svg-world-rift';
    default:
      return 'svg-world-1';
  }
}

function worldShortLabel(tag: WorldTag, spoilerSafe: boolean): string {
  switch (tag) {
    case 'world-2':
      return spoilerSafe ? 'World 2' : "Galuf's World";
    case 'world-3':
      return spoilerSafe ? 'World 3' : 'Merged World';
    case 'rift':
      return spoilerSafe ? 'Final Domain' : 'The Rift';
    default:
      return 'World 1';
  }
}

const EXPLICIT_SHORT_LABELS: Readonly<
  Record<string, { readonly safe: string; readonly spoiler: string }>
> = {
  'step-22-rift-desert-forest-cave': {
    safe: 'Dim. Desert/Cave',
    spoiler: 'Rift: Cave/Omega',
  },
  'step-23-rift-castle': {
    safe: 'Dim. Tower/Castle',
    spoiler: 'Rift: Tower/Castle',
  },
  'step-24-rift-final-floor': {
    safe: 'Final Floor',
    spoiler: 'Final Floor',
  },
};

function shortNodeLabel(step: WalkthroughStep, spoilerSafe: boolean): string {
  const explicit = EXPLICIT_SHORT_LABELS[step.id];
  if (explicit) {
    return spoilerSafe ? explicit.safe : explicit.spoiler;
  }
  const raw = spoilerSafe ? step.title : (step.spoilerTitle ?? step.title);
  const cleaned = raw
    .replace(/\s*\[.*?\]\s*/g, ' ')
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/^(?:Act|World)\s*\d+\s*[:·—–-]\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= 15) return cleaned;
  return `${cleaned.slice(0, 14).replace(/[\s/→—–:,&[\]-]+$/g, '')}…`;
}

function nodeFooterLeft(step: WalkthroughStep, spoilerSafe: boolean): string {
  if (step.missableChestCount > 0) {
    return `${step.missableChestCount}m chests`;
  }
  if (step.missableHiddenCount > 0) {
    return `${step.missableHiddenCount}m hidden`;
  }
  return worldShortLabel(step.worldTag, spoilerSafe);
}

export function ThreeWorldsRouteSchematic({
  steps,
  checked,
  activeStepId,
  spoilerSafe,
  onSelectStep,
}: ThreeWorldsRouteSchematicProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${uid}-ff5-route-arrow`;
  const ordered = [...steps].sort((a, b) => a.order - b.order).slice(0, 24);

  const positions = ordered.map((step, idx) => {
    const row = Math.floor(idx / 5);
    const colInRow = idx % 5;
    const col = row % 2 === 1 ? 4 - colInRow : colInRow;
    const x = COL_XS[col] ?? 28;
    const y = ROW_YS[row] ?? 90;
    return { step, idx, row, col, x, y };
  });

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 980 656"
        className="h-auto w-full min-w-[700px] select-none"
        role="group"
        aria-label="Interactive Final Fantasy V Three-World and Final Domain 24-Stop Point-of-No-Return Schematic showing all chronological stops and permanent cutoff locks"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id={arrowId}
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 7 4 L 0 7 z" className="svg-title" />
          </marker>
        </defs>

        {/* Outer Observatory Plate */}
        <rect
          x="6"
          y="6"
          width="968"
          height="644"
          rx="12"
          strokeWidth="2.2"
          className="svg-bg-plate"
        />
        <rect
          x="12"
          y="12"
          width="956"
          height="632"
          rx="9"
          strokeWidth="1.2"
          className="svg-bg-inner"
        />

        {/* Header */}
        <text x="28" y="38" fontSize="14.2" className="svg-title">
          {spoilerSafe
            ? 'THREE WORLDS & FINAL DOMAIN — 24-STOP CUTOFF SCHEMATIC'
            : 'WORLD 1 · GALUF WORLD · MERGED WORLD · RIFT — 24-STOP CUTOFF SCHEMATIC'}
        </text>
        <text x="952" y="38" fontSize="10.2" textAnchor="end" className="svg-mono">
          CHRONOLOGICAL ROUTE · NOT A GEOGRAPHIC MAP
        </text>
        <text x="28" y="58" fontSize="11" className="svg-subtitle">
          24 Verified Stops · {TOTAL_CHESTS} Chests ({TOTAL_MISSABLE_CHESTS} Missable) ·{' '}
          {TOTAL_HIDDEN_ITEMS} Hidden Items ({TOTAL_MISSABLE_HIDDEN} Missable) · Click any stop to
          jump
        </text>
        <line
          x1="28"
          y1="72"
          x2="952"
          y2="72"
          strokeWidth="1"
          className="svg-accent-stroke"
          opacity="0.7"
        />

        {/* Route Connectors */}
        {positions.slice(0, -1).map((curr, idx) => {
          const next = positions[idx + 1];
          if (!next) return null;

          if (curr.row === next.row) {
            const goingRight = next.x > curr.x;
            const x1 = goingRight ? curr.x + NODE_W : curr.x;
            const x2 = goingRight ? next.x : next.x + NODE_W;
            const y = curr.y + NODE_H / 2;
            return (
              <line
                key={`edge-${curr.step.id}-${next.step.id}`}
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                strokeWidth="2.1"
                markerEnd={`url(#${arrowId})`}
                className="svg-route-line"
              />
            );
          }

          const cx = curr.x + NODE_W / 2;
          return (
            <line
              key={`edge-${curr.step.id}-${next.step.id}`}
              x1={cx}
              y1={curr.y + NODE_H}
              x2={cx}
              y2={next.y}
              strokeWidth="2.3"
              strokeDasharray="5 3"
              markerEnd={`url(#${arrowId})`}
              className="svg-route-branch"
            />
          );
        })}

        {/* 24 Stop Nodes */}
        {positions.map(({ step, x, y }) => {
          const isDone = Boolean(checked[step.checkId]);
          const isActive = activeStepId === step.id;
          const ponr = Boolean(step.gate?.isPermanentPonr || step.isOneTimeDungeon);

          const boxClass = isActive
            ? 'svg-node-box svg-node-active'
            : isDone
              ? 'svg-node-box svg-node-done'
              : ponr
                ? 'svg-node-box svg-node-ponr'
                : 'svg-node-box';

          const orderTag = `#${String(step.order).padStart(2, '0')}`;
          const displayTitle = spoilerSafe ? step.title : (step.spoilerTitle ?? step.title);
          const footerLeft = nodeFooterLeft(step, spoilerSafe);
          const footerRight = isDone ? 'DONE' : `${step.cumulativeChests}/${TOTAL_CHESTS}`;

          return (
            <g
              key={step.id}
              role="button"
              tabIndex={0}
              aria-label={`Jump to step ${step.order}: ${displayTitle}${ponr ? ' (Permanent Point of No Return)' : ''} (${step.cumulativeChests} of ${TOTAL_CHESTS} chests)`}
              className="svg-node-btn"
              onClick={() => onSelectStep(step.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStep(step.id);
                }
              }}
            >
              <title>
                {`Step ${step.order}: ${displayTitle} (${step.location}) — ${step.cumulativeChests}/${TOTAL_CHESTS} chests, ${step.cumulativeHiddenItems}/${TOTAL_HIDDEN_ITEMS} hidden${ponr ? ' · POINT OF NO RETURN' : ''}`}
              </title>

              <rect
                x={x}
                y={y}
                width={NODE_W}
                height={NODE_H}
                rx="7"
                strokeWidth={isActive ? '2.4' : ponr ? '1.9' : '1.4'}
                className={boxClass}
              />

              {/* Top Row */}
              <circle cx={x + 13} cy={y + 15} r="4.5" className={worldOrbClass(step.worldTag)} />
              <text x={x + 23} y={y + 19} fontSize="10" className="svg-mono">
                {orderTag}
              </text>

              {ponr && (
                <g aria-hidden="true">
                  <rect
                    x={x + NODE_W - 52}
                    y={y + 7}
                    width="44"
                    height="15"
                    rx="4"
                    className="svg-ponr-badge"
                  />
                  <text
                    x={x + NODE_W - 30}
                    y={y + 17.5}
                    fontSize="8.5"
                    textAnchor="middle"
                    className="svg-ponr-text"
                  >
                    CUTOFF
                  </text>
                </g>
              )}

              {/* Middle Row */}
              <text x={x + 10} y={y + 43} fontSize="11.2" className="svg-label">
                {shortNodeLabel(step, spoilerSafe)}
              </text>

              {/* Bottom Row */}
              <text x={x + 10} y={y + 62} fontSize="9.2" className="svg-subtitle">
                {footerLeft}
              </text>
              <text
                x={x + NODE_W - 10}
                y={y + 62}
                fontSize="9.2"
                textAnchor="end"
                className="svg-mono"
              >
                {footerRight}
              </text>
            </g>
          );
        })}

        {/* 25th Slot: Compact 4-PONR Summary Card */}
        <g aria-hidden="true">
          <rect
            x="784"
            y="498"
            width={NODE_W}
            height={NODE_H}
            rx="7"
            strokeWidth="1.5"
            className="svg-tier-band"
          />
          <text x="794" y="516" fontSize="9.4" className="svg-mono">
            MAJOR CUTOFF LOCKS
          </text>
          <text x="794" y="534" fontSize="9.8" className="svg-label">
            Karnak 10m · W1→W2
          </text>
          <text x="794" y="549" fontSize="9.8" className="svg-label">
            {spoilerSafe ? 'W2 Citadel · Fork Twr' : 'Exdeath 11F · Fork Twr'}
          </text>
          <text x="794" y="564" fontSize="8.8" className="svg-subtitle">
            {TOTAL_MISSABLE_CHESTS}m ch · {TOTAL_MISSABLE_HIDDEN}m hid · 4 Genji
          </text>
        </g>

        {/* Legend Strip */}
        <line
          x1="28"
          y1="596"
          x2="952"
          y2="596"
          strokeWidth="1"
          className="svg-accent-stroke"
          opacity="0.55"
        />

        <rect x="28" y="610" width="44" height="16" rx="4" className="svg-ponr-badge" />
        <text x="50" y="621" fontSize="8.5" textAnchor="middle" className="svg-ponr-text">
          CUTOFF
        </text>
        <text x="79" y="622" fontSize="10.2" className="svg-subtitle">
          Point of No Return
        </text>

        <circle cx="196" cy="618" r="5" className="svg-world-1" />
        <text x="206" y="622" fontSize="10.2" className="svg-subtitle">
          World 1
        </text>

        <circle cx="272" cy="618" r="5" className="svg-world-2" />
        <text x="282" y="622" fontSize="10.2" className="svg-subtitle">
          {spoilerSafe ? 'World 2' : "Galuf's World"}
        </text>

        <circle cx="384" cy="618" r="5" className="svg-world-3" />
        <text x="394" y="622" fontSize="10.2" className="svg-subtitle">
          {spoilerSafe ? 'World 3' : 'Merged World'}
        </text>

        <circle cx="498" cy="618" r="5" className="svg-world-rift" />
        <text x="508" y="622" fontSize="10.2" className="svg-subtitle">
          {spoilerSafe ? 'Final Domain' : 'The Rift'}
        </text>

        <rect
          x="604"
          y="611"
          width="14"
          height="14"
          rx="3"
          strokeWidth="1.4"
          className="svg-node-done"
        />
        <text x="624" y="622" fontSize="10.2" className="svg-subtitle">
          Cleared
        </text>

        <rect
          x="690"
          y="611"
          width="14"
          height="14"
          rx="3"
          strokeWidth="1.8"
          className="svg-node-active"
        />
        <text x="710" y="622" fontSize="10.2" className="svg-subtitle">
          Current Stop
        </text>
      </svg>
    </div>
  );
}
