/**
 * The homepage draws every project with the same 153 dots: one for each
 * country in the World Happiness analysis. Each function here places them.
 * Positions are percentages of the drawing area, measured from the top left.
 */
import countries from '../data/countries.json';
import { airlines } from '../data/airlines';

export const DOT_COUNT = countries.length;

export type Tone = 'base' | 'negative' | 'neutral' | 'positive' | 'highlight' | 'off';
export interface Dot { x: number; y: number; tone: Tone; scale: number; label?: string }
export interface Mark { x: number; y: number; text: string; align?: 'start' | 'middle' | 'end'; kind?: 'axis' | 'key' | 'point'; tone?: Tone }
export interface Formation { dots: Dot[]; marks: Mark[]; rules: number[] }
export type FormationName = 'happiness' | 'airlines' | 'todo' | 'deck' | 'stack' | 'initials';

const round = (n: number) => Math.round(n * 100) / 100;

/** Dots that a drawing does not need shrink away instead of being removed. */
function pad(dots: Dot[]): Dot[] {
  if (dots.length > DOT_COUNT) throw new Error(`Too many dots: ${dots.length} of ${DOT_COUNT}`);
  const spare = Array.from({ length: DOT_COUNT - dots.length }, (): Dot => ({ x: 50, y: 50, tone: 'off', scale: 0 }));
  return [...dots, ...spare].map((d) => ({ ...d, x: round(d.x), y: round(d.y) }));
}

const GDP = { min: 6.3, max: 11.6 };
const SCORE = { min: 2.3, max: 8 };
const gdpX = (gdp: number) => 6 + ((gdp - GDP.min) / (GDP.max - GDP.min)) * 92;
const scoreY = (score: number) => 92 - ((score - SCORE.min) / (SCORE.max - SCORE.min)) * 90;

function happiness(): Formation {
  const dots = countries.map((c): Dot => ({
    x: gdpX(c.gdp), y: scoreY(c.score),
    tone: c.name === 'Jordan' ? 'highlight' : 'base',
    scale: c.name === 'Jordan' ? 1.5 : 1,
    label: `${c.name}: ${c.score.toFixed(2)}`,
  }));
  const jordan = countries.find((c) => c.name === 'Jordan');
  if (!jordan) throw new Error('Jordan is missing from the happiness data');
  return {
    dots: pad(dots),
    marks: [
      ...[3, 5, 7].map((s): Mark => ({ x: 0, y: scoreY(s), text: String(s), kind: 'axis' })),
      { x: 0, y: 1, text: 'Happiness score', kind: 'axis' },
      { x: 100, y: 98, text: 'GDP per person, log scale', align: 'end', kind: 'axis' },
      { x: gdpX(jordan.gdp), y: scoreY(jordan.score) + 7.5, text: 'Jordan', align: 'middle', kind: 'point' },
    ],
    rules: [3, 5, 7].map((s) => round(scoreY(s))),
  };
}

export const TWEETS_PER_DOT = 100;

function airlineTweets(): Formation {
  const dots: Dot[] = [];
  const marks: Mark[] = [];
  const group = 100 / airlines.length;
  airlines.forEach((airline, a) => {
    const centre = group * (a + 0.5);
    (['negative', 'neutral', 'positive'] as const).forEach((tone, t) => {
      const count = Math.round(airline[tone] / TWEETS_PER_DOT);
      for (let i = 0; i < count; i++) {
        dots.push({ x: centre + (t - 1) * group * 0.27, y: 86 - i * 5.9, tone, scale: 1, label: `${airline.name}, ${tone}: ${airline[tone].toLocaleString('en-GB')}` });
      }
    });
    marks.push({ x: centre, y: 95, text: airline.name, align: 'middle', kind: 'axis' });
  });
  (['negative', 'neutral', 'positive'] as const).forEach((tone, i) => marks.push({ x: 72, y: 4 + i * 7, text: tone[0]?.toUpperCase() + tone.slice(1), kind: 'key', tone }));
  return { dots: pad(dots), marks, rules: [] };
}

function todo(): Formation {
  const lengths = [24, 17, 27, 21, 25, 19];
  const dots: Dot[] = [];
  lengths.forEach((length, row) => {
    const y = 10 + row * 16;
    const done = row === 1;
    dots.push({ x: 9, y, tone: done ? 'highlight' : 'base', scale: 2.1 });
    for (let i = 0; i < length; i++) dots.push({ x: 18 + i * 2.9, y, tone: done ? 'neutral' : 'base', scale: 0.8 });
  });
  return { dots: pad(dots), marks: [], rules: [] };
}

function deck(): Formation {
  // Same order and layout as the buttons in app.py.
  const buttons = ['Discord', 'Spotify', 'MS Edge', 'Google Chrome', 'Steam'];
  const dots: Dot[] = [];
  const marks: Mark[] = [];
  buttons.forEach((name, b) => {
    const left = 5 + (b % 2) * 49;
    const top = 6 + Math.floor(b / 2) * 33;
    for (let i = 0; i < 30; i++) {
      dots.push({ x: left + (i % 10) * 4.5, y: top + Math.floor(i / 10) * 6.6, tone: name === 'Spotify' ? 'highlight' : 'base', scale: 1, label: name });
    }
    marks.push({ x: left - 1, y: top + 20.5, text: name, kind: 'axis' });
  });
  return { dots: pad(dots), marks, rules: [] };
}

function stack(): Formation {
  const perRow = 17;
  const rows = DOT_COUNT / perRow;
  const dots = Array.from({ length: DOT_COUNT }, (_, i): Dot => {
    const row = Math.floor(i / perRow);
    const newest = row === rows - 1;
    return { x: 14 + (i % perRow) * 4 + (newest ? 6 : 0), y: 92 - row * 9 - (newest ? 8 : 0), tone: newest ? 'highlight' : 'base', scale: 1 };
  });
  return { dots: pad(dots), marks: [
    { x: 86.5, y: 12, text: 'Last in', align: 'start', kind: 'point' },
    { x: 81, y: 92, text: 'First in', align: 'start', kind: 'axis' },
  ], rules: [] };
}

/** The "ab" monogram. */
function initials(): Formation {
  const dots: Dot[] = [];
  const ring = (cx: number, count: number, r: number, tone: Tone) => {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      dots.push({ x: cx + Math.cos(a) * r, y: 62 + Math.sin(a) * r * 1.9, tone, scale: 1 });
    }
  };
  for (const [cx, tone] of [[27, 'base'], [73, 'highlight']] as const) { ring(cx, 34, 14, tone); ring(cx, 22, 10.4, tone); }
  for (let i = 0; i < 14; i++) dots.push({ x: 42.8 + (i % 2) * 2.6, y: 36 + Math.floor(i / 2) * 8.6, tone: 'base', scale: 1 });
  for (let i = 0; i < 26; i++) dots.push({ x: 54.6 + (i % 2) * 2.6, y: 4 + Math.floor(i / 2) * 7, tone: 'base', scale: 1 });
  return { dots: pad(dots), marks: [], rules: [] };
}

export const formations: Record<FormationName, () => Formation> = { happiness, airlines: airlineTweets, todo, deck, stack, initials };
