// Shared by the weekly dashboard mockup (WeeklyLive.astro), on the server for the resting state and in the browser for the loop.
// Weeks are numbered from 0 and the data repeats after the last one, so the dashboard can keep moving on for ever.

export const pick = (list: number[], i: number) => list[((i % list.length) + list.length) % list.length];

// The label of week `i`, when week 0 is calendar week `firstWeek`: W10, W11, ... W52, W1, ...
export const weekLabel = (firstWeek: number, i: number) => `W${(((firstWeek + i - 1) % 52) + 52) % 52 + 1}`;

export const total = (series: number[][], i: number) => series.reduce((sum, list) => sum + pick(list, i), 0);

// How far week `i` is from the average of the four weeks before it, in percent.
export function against(list: (i: number) => number, i: number) {
  const average = [1, 2, 3, 4].reduce((sum, k) => sum + list(i - k), 0) / 4;
  return { average, percent: average ? Math.round(((list(i) - average) / average) * 100) : 0 };
}
