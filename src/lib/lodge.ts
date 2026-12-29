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

// The sticks, back to front. Each has one gnawed, pointed end and one cut end.
// Numbers come from a fixed seed, so the lodge is the same on every visit.
export function sticks() {
  let seed = 23;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const W = LODGE_MAX, H = W * LODGE_RISE, n = (v: number) => v.toFixed(1);
  const place = (u: number, t: number, length: number, thick: number, turn: number) => {
    const slope = ((profile(u + 0.03) - profile(u - 0.03)) * H) / (0.06 * W);
    const a = -Math.atan(slope) * 0.92 + turn, flip = random() < 0.5 ? 1 : -1;
    const dx = Math.cos(a) * flip, dy = Math.sin(a) * flip, nx = -dy, ny = dx, l = length / 2, w = thick / 2;
    const x = u * W, y = H - t * profile(u) * H, bend = (random() - 0.5) * length * 0.16;
    const at = (along: number, across: number) => `${n(x + dx * along + nx * across)} ${n(y + dy * along + ny * across)}`;
    const body = `M${at(-l, -w)}Q${at(0, -w + bend)} ${at(l - thick * 1.3, -w * 0.9)}L${at(l, w * 0.2)}L${at(l - thick * 0.9, w * 0.9)}Q${at(0, w + bend)} ${at(-l, w)}`;
    return body + `Q${at(-l - w * 0.9, 0)} ${at(-l, -w)}Z M${at(-l, -w)}Q${at(-l + w * 0.9, 0)} ${at(-l, w)}`;
  };
  const heap: string[] = [];
  for (const [row, t] of [0.92, 0.78, 0.62, 0.46, 0.3, 0.16, 0.03].entries()) {
    const count = [5, 7, 8, 10, 11, 12, 12][row], from = 0.44 - 0.4 * Math.sqrt((row + 0.5) / 7), to = 0.44 + 0.52 * Math.sqrt((row + 0.5) / 7);
    const order = Array.from({ length: count }, (_, i) => i).sort(() => random() - 0.5);
    for (const i of order) {
      const u = from + ((to - from) * (i + 0.2 + 0.6 * random())) / count;
      heap.push(place(u, t + (random() - 0.5) * 0.1, 44 + 52 * random() ** 1.4, 3.4 + 4 * random(), (random() - 0.5) * 0.8));
    }
  }
  return heap;
}
