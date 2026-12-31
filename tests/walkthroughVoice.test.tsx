import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WalkthroughView } from '../src/components/views/WalkthroughView';
import { WALKTHROUGH_STEPS } from '../src/data/walkthrough';

const noop = () => {};

function renderStop(order: number) {
  const markup = renderToStaticMarkup(
    <WalkthroughView
      checked={{}}
      playstyle="100%"
      focusMode
      spoilerSafe
      platform="pixel-remaster"
      keepAwake={false}
      wakeLock={{ status: 'idle', supported: true, error: null }}
      focusedStepId={WALKTHROUGH_STEPS[order - 1].id}
      onToggleKeepAwake={noop}
      onChangeFocusedStepId={noop}
      onToggleChecked={noop}
      onToggleFocusMode={noop}
      onNavigate={noop}
    />,
  );
  const articleStart = markup.indexOf('<article');
  expect(articleStart).toBeGreaterThanOrEqual(0);
  return markup.slice(articleStart);
}

function routeDirections(card: string) {
  return card.match(/<ol\b[^>]*>([\s\S]*?)<\/ol>/)?.[1] ?? '';
}

describe('walkthrough unlocks', () => {
  it('keeps the first stop useful without showing job or late-game systems', () => {
    const card = renderStop(1);
    expect(card).toMatch(/Phoenix Down chest/);
    expect(card).toMatch(/Piano #1/);
    expect(card).not.toMatch(/\b(?:jobs?|ABP|Blue Magic|Mix|Genji|Sealed Weapons|World [23])\b/i);
  });

  it('teaches jobs and Learning after the Wind Crystal event, before spell practice', () => {
    const directions = routeDirections(renderStop(2));
    expect(directions).toMatch(
      /Wing Raptor[\s\S]+Wind Crystal[\s\S]+Ability Points \(ABP\)[\s\S]+Learning[\s\S]+Goblin Punch/,
    );
  });

  it('teaches Summon and Mix after the appropriate crystal fights', () => {
    expect(routeDirections(renderStop(5))).toMatch(/Garula[\s\S]+Summoner[\s\S]+Use Summon/);
    expect(routeDirections(renderStop(6))).not.toMatch(/\bMix\b/);
    expect(routeDirections(renderStop(8))).toMatch(/Archeoaevis[\s\S]+Earth Crystal shards[\s\S]+Mix/);
  });

  it('does not present the secret job checklist before the submarine route opens', () => {
    expect(renderStop(19)).not.toMatch(/Jobs Unlocked|Sunken Tower Mimic|Master Mimic/);
    expect(renderStop(20)).toMatch(/Jobs Unlocked[\s\S]+Mime/);
  });
});
