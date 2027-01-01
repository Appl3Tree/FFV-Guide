import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { GbaBonusView } from '../src/components/views/GbaBonusView';

const PROTECTED_SPOILER_PATTERNS: readonly RegExp[] = [
  /\bNeo Exdeath\b/i,
  /\bExdeath\b/i,
  /\bKrile\b/i,
  /\bGaluf['’]?s sacrifice\b/i,
  /\bGaluf['’]?s World\b/i,
  /\bGaluf dies\b/i,
  /\bInterdimensional Rift\b/i,
  /\bRift\b/i,
  /\bHalicarnassus\b/i,
  /\bNecrophobe\b/i,
  /\bOmega Badge\b/i,
  /\bOmega\b/i,
  /\bShinryu\b/i,
  /\bMerged World\b/i,
  /\bFamed Mimic Gogo\b/i,
  /\bGogo\b/i,
  /\bEnuo\b/i,
];

describe('GbaBonusView SSR spoiler safety, affinity formatting, and HTML validity', () => {
  it.each([
    'sealed-temple-unlock',
    'boss-void-sovereign',
    'job-necromancer',
    'cloister-overview',
  ] as const)(
    'renders %s sub-tab cleanly with zero spoiler leaks, zero blank Weak/Absorb labels, and zero buttons nested inside labels',
    (anchor) => {
      const html = renderToStaticMarkup(
        <GbaBonusView spoilerSafe sessionUid={null} highlightId={anchor} />,
      );

      const visibleText = html.replace(/<[^>]+>/g, ' ');
      const ariaLabels = [...html.matchAll(/(?:aria-label|title)="([^"]*)"/g)]
        .map((m) => m[1])
        .join(' ');

      for (const re of PROTECTED_SPOILER_PATTERNS) {
        expect(visibleText).not.toMatch(re);
        expect(ariaLabels).not.toMatch(re);
      }

      expect(html).not.toMatch(/Weak:\s*(?:·|<|$)/);
      expect(html).not.toMatch(/Absorb:\s*(?:·|<|$)/);
      expect(html).not.toContain('##');
      expect(html).not.toMatch(/<label\b[^>]*>(?:(?!<\/label>)[\s\S])*?<button\b/i);
    },
  );
});
