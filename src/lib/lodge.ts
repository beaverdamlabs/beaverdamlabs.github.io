// The beaver lodge, shared by the drawing and the live pond.
// u runs 0 to 1 across the lodge; the result is its height, 0 to 1.
export const profile = (u: number) => {
  if (u <= 0 || u >= 1) return 0;
  const heap = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.88)), 0.95);
  return Math.max(0, heap * (0.96 + 0.05 * Math.sin(u * 21) + 0.03 * Math.sin(u * 47 + 1)));
};

export const LODGE_MAX = 340; // units across the drawing
export const LODGE_RISE = 0.28; // height as a share of width
export const HORIZON = 0.4; // waterline, as a share of the pond's height
export const REFLECTION = 1.12; // reflection depth as a share of lodge height

// Draws a heap of sticks, the first at the bottom. Each has a gnawed,
// pointed end and a cut end. A stick keeps its shape as the lodge grows around it.
export function heap(total: number) {
  const W = LODGE_MAX, H = W * LODGE_RISE;
  const size = Math.min(1.1, Math.max(0.5, Math.pow(76 / total, 0.3)));
  const f = (v: number) => v.toFixed(1);
  return Array.from({ length: total }, (_, i) => {
    let seed = 7919 * (i + 23);
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    random(); random();
    // Lower layers are wider, so they hold more sticks. Going round by the golden
    // ratio spreads neighbours in time across the heap.
    const t = 0.02 + 0.9 * (1 - Math.sqrt(1 - i / total)), reach = Math.pow(1 - t, 0.62);
    const u = 0.45 - 0.42 * reach + 0.94 * reach * ((i * 0.618034 + 0.12 * random()) % 1);
    const length = (40 + 50 * random() ** 1.4) * size, thick = (3.6 + 3.6 * random()) * size;
    const slope = ((profile(u + 0.03) - profile(u - 0.03)) * H) / (0.06 * W);
    const a = -Math.atan(slope) * 0.92 + (random() - 0.5) * 0.85, flip = random() < 0.5 ? 1 : -1;
    const dx = Math.cos(a) * flip, dy = Math.sin(a) * flip, l = length / 2, w = thick / 2, bend = (random() - 0.5) * length * 0.16;
    const x = u * W, y = H - t * profile(u) * H;
    const at = (along: number, across: number) => `${f(x + dx * along - dy * across)} ${f(y + dy * along + dx * across)}`;
    return `M${at(-l, -w)}Q${at(0, bend - w)} ${at(l - thick * 1.3, -w * 0.9)}L${at(l, w * 0.2)}L${at(l - thick * 0.9, w * 0.9)}Q${at(0, w + bend)} ${at(-l, w)}Q${at(-l - w * 0.9, 0)} ${at(-l, -w)}ZQ${at(-l + w * 0.9, 0)} ${at(-l, w)}`;
  });
}
