import { AlertTriangle, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import type { RecoveryStatus } from '../../types/guide';

interface RecoveryBadgeProps {
  status: RecoveryStatus;
  compact?: boolean;
}

const RECOVERY_CONFIG: Record<
  RecoveryStatus,
  { label: string; shortLabel: string; hint: string; className: string }
> = {
  'permanent-missable': {
    label: 'Permanent Missable',
    shortLabel: 'Missable',
    hint: 'Locked out forever after its one-time dungeon, timer, boss phase, or transformation window closes.',
    className: 'recovery-missable',
  },
  'world-cutoff': {
    label: 'World Cutoff',
    shortLabel: 'World Cutoff',
    hint: 'Complete before crossing the active World transition or major story cutoff.',
    className: 'recovery-cutoff',
  },
  revisitable: {
    label: 'Revisitable',
    shortLabel: 'Revisitable',
    hint: 'Accessible later in the run right up to the final boss encounter.',
    className: 'recovery-revisitable',
  },
  'gba-advance-only': {
    label: 'GBA Advance Only',
    shortLabel: 'GBA Only',
    hint: 'Exclusive to Final Fantasy V Advance (GBA / 2013 Mobile-Steam) and omitted from Pixel Remaster.',
    className: 'recovery-gba',
  },
};

export function RecoveryBadge({ status, compact = false }: RecoveryBadgeProps) {
  const cfg = RECOVERY_CONFIG[status];
  return (
    <span className={`ff5-pill ${cfg.className}`} title={cfg.hint}>
      {status === 'permanent-missable' && (
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {status === 'world-cutoff' && (
        <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {status === 'revisitable' && (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {status === 'gba-advance-only' && (
        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{compact ? cfg.shortLabel : cfg.label}</span>
    </span>
  );
}
