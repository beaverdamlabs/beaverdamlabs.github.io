// The moon's phase from the date: 0 new, 0.25 first quarter, 0.5 full.
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14), MONTH = 29.530588853 * 864e5;
export const phase = (date: number) => ((((date - NEW_MOON) / MONTH) % 1) + 1) % 1;
export const lit = (p: number) => Math.round(50 - 50 * Math.cos(2 * Math.PI * p));

// Fine lines across the lit or the dark part, for a moon of radius r centred on 0, 0.
export function hatch(p: number, r: number, side: 'lit' | 'dark', gap = 4.5) {
  let d = '';
  for (let y = -r + gap; y < r; y += gap) {
    const c = Math.sqrt(r * r - y * y), edge = c * Math.cos(2 * Math.PI * p);
    // Seen from the north, a growing moon is lit on the right.
    const light = p < 0.5 ? [edge, c] : [-c, -edge], dark = p < 0.5 ? [-c, edge] : [-edge, c];
    const [a, b] = side === 'lit' ? light : dark;
    if (b - a > 1) d += `M${a.toFixed(1)} ${y.toFixed(1)}H${b.toFixed(1)}`;
  }
  return d;
}
export const label = (p: number) => `Tonight's moon, ${lit(p)}% lit`;
