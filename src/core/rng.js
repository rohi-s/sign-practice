// Small seeded random generator (mulberry32) so practice rounds are
// testable and reproducible. Pass `Math.random` in the app if you like.

export function makeRng(seed = Date.now()) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one item by weight. Items with weight <= 0 are never picked. Returns null if none. */
export function weightedPick(items, weightOf, rng) {
  let total = 0;
  for (const it of items) total += Math.max(0, weightOf(it));
  if (total <= 0) return null;
  let r = rng() * total;
  for (const it of items) {
    const w = Math.max(0, weightOf(it));
    if (w === 0) continue;
    if (r < w) return it;
    r -= w;
  }
  // Floating-point edge: return the last positive-weight item.
  for (let i = items.length - 1; i >= 0; i--) if (weightOf(items[i]) > 0) return items[i];
  return null;
}

/** Fisher–Yates shuffle (returns a new array). */
export function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
