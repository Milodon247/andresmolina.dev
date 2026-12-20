import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * The site is neon dark by default and light only while the CSS-only theme switch is on. Both token
 * lists must define the same colours, or the switched page would mix the two schemes.
 */
const css = readFileSync('src/styles/global.css', 'utf8');

function tokens(block: string): Record<string, string> {
  const entries = [...block.matchAll(/(--color-[\w-]+):\s*([^;]+);/g)].map((m): [string, string] => [
    m[1] ?? '',
    m[2] ?? '',
  ]);
  return Object.fromEntries(entries);
}

function blockAt(start: number): string {
  if (start === -1) throw new Error('Block not found in global.css');
  return css.slice(start, css.indexOf('}', start));
}

const dark = tokens(blockAt(css.indexOf('@theme {')));
const light = tokens(blockAt(css.search(/^:root:has\(#theme-toggle:checked\) \{/m)));

describe('theme tokens', () => {
  it('define the same colours in the dark default and the light switch', () => {
    expect(Object.keys(dark).length).toBeGreaterThan(5);
    expect(Object.keys(light).sort()).toEqual(Object.keys(dark).sort());
  });

  it('do not follow the system scheme (dark is the default)', () => {
    expect(css).not.toMatch(/prefers-color-scheme/);
    expect(dark['--color-bg']).toBe('#060a13');
    expect(light['--color-bg']).toBe('#ffffff');
  });
});
