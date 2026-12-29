// The lodge outline, shared by the still drawing and the live pond.
// u runs 0 to 1 across the lodge; the result is its height, 0 to 1.
export const profile = (u: number) =>
  u <= 0 || u >= 1 ? 0 : Math.pow(Math.sin(Math.PI * Math.pow(u, 0.94)), 0.86);

export const LODGE_MAX = 340; // px, widest the lodge gets
export const LODGE_SHARE = 0.56; // of the pond's width, on small screens
export const LODGE_RISE = 0.27; // height as a share of width
export const HORIZON = 0.4; // waterline, as a share of the pond's height
export const REFLECTION = 1.12; // reflection depth as a share of lodge height
