import { describe, expect, it } from 'vitest';
import { airlines } from '../../src/data/airlines';
import { DOT_COUNT, formations, type FormationName } from '../../src/lib/formations';
import { formatMonth, withBase } from '../../src/lib/site';

describe('formations', () => {
  it.each(Object.keys(formations) as FormationName[])('%s uses all 153 dots and stays inside the drawing', (name) => {
    const { dots } = formations[name]();
    expect(dots).toHaveLength(153);
    for (const d of dots) {
      expect(d.x).toBeGreaterThanOrEqual(0);
      expect(d.x).toBeLessThanOrEqual(100);
      expect(d.y).toBeGreaterThanOrEqual(0);
      expect(d.y).toBeLessThanOrEqual(100);
    }
  });

  it('highlights only Jordan in the happiness chart', () => {
    const marked = formations.happiness().dots.filter((d) => d.tone === 'highlight');
    expect(marked.map((d) => d.label)).toEqual(['Jordan: 4.63']);
  });

  it('counts every tweet in the airline data', () => {
    expect(airlines.reduce((sum, a) => sum + a.negative + a.neutral + a.positive, 0)).toBe(14640);
    expect(DOT_COUNT).toBe(153);
  });
});

describe('site helpers', () => {
  it('builds links for a domain root and for a sub-folder', () => {
    expect(withBase('work/', '/')).toBe('/work/');
    expect(withBase('work/', '/ABarqawi9/')).toBe('/ABarqawi9/work/');
    expect(withBase('', '/ABarqawi9')).toBe('/ABarqawi9/');
  });

  it('formats months', () => expect(formatMonth('2026-10')).toBe('Oct 2026'));
});
