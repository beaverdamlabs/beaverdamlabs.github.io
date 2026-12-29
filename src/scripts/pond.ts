// Live water for the home page. A small wave simulation on a grid, drawn as fine
// lines that are only visible where the water moves or reflects the lodge.
import { profile, LODGE_RISE, HORIZON, REFLECTION } from '../lib/lodge';

const FINE = 5; // px between grid columns, wider on wide screens
const ROWS = 56; // grid rows, near the lodge to near the viewer
const LINES = 40; // lines drawn across the water
const SHADES = 20; // steps of line opacity
const STEP = 1 / 60; // seconds per simulation step
const CYCLE = 12; // seconds for one ebb and flow
const TAU = Math.PI * 2;

const smooth = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

function start(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const button = root.querySelector('button')!;
  const g = canvas.getContext('2d');
  if (!g) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const dark = matchMedia('(prefers-color-scheme: dark)');

  let CELL = FINE, W = 0, H = 0, horizon = 0, deep = 0, cols = 0;
  let height = new Float32Array(0), speed = new Float32Array(0), damping = new Float32Array(0);
  let lodge = { x: 0, w: 0, h: 0 };
  let ink = '', water = '', foam = '';
  let t = 0, last = 0, owed = 0, raf = 0, visible = true, held = false;
  let presses: { x: number; y: number; n: number }[] = [];

  // Worked out once: the water looks this up thousands of times a frame.
  const outline = Float32Array.from({ length: 513 }, (_, i) => profile(i / 512));
  const lodgeAt = (x: number) => {
    const u = (x - lodge.x) / lodge.w;
    return u <= 0 || u >= 1 ? 0 : lodge.h * outline[(u * 512) | 0];
  };
  // The surface is held still where it meets the lodge.
  const shore = (x: number) => smooth(0, 60, Math.abs(x - lodge.x - lodge.w / 2) - lodge.w / 2);

  function colors() {
    const s = getComputedStyle(root);
    ink = s.getPropertyValue('--ink').trim();
    water = s.getPropertyValue('--deep').trim();
    foam = s.getPropertyValue('--foam').trim();
  }

  function size() {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = box.width; H = box.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    g!.setTransform(dpr, 0, 0, dpr, 0, 0);
    horizon = Math.round(H * HORIZON) + 0.5;
    deep = H - horizon - 6;
    // The drawing sets where the lodge stands.
    const still = root.querySelector('.lodge')!.getBoundingClientRect(), w = still.width;
    lodge = { w, h: w * LODGE_RISE, x: still.left - box.left };
    CELL = Math.max(FINE, W / 300);
    cols = Math.ceil(W / CELL) + 1;
    height = new Float32Array(cols * ROWS);
    speed = new Float32Array(cols * ROWS);
    damping = new Float32Array(cols * ROWS);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < cols; c++) {
      const edge = Math.min(c, cols - 1 - c, ROWS - 1 - r); // open water absorbs at its edges
      damping[r * cols + c] = 0.987 - 0.09 * (1 - smooth(0, 9, edge));
    }
  }

  // Pushes the water at a point. The push sums to zero, so the pond settles level.
  function push(x: number, y: number, power: number, radius: number) {
    const cx = x / CELL;
    const cr = Math.pow(Math.min(1, Math.max(0, (y - horizon) / deep)), 1 / 1.55) * (ROWS - 1);
    const reach = radius * 3;
    for (let r = Math.max(0, (cr - reach) | 0); r < Math.min(ROWS, cr + reach); r++)
      for (let c = Math.max(0, (cx - reach) | 0); c < Math.min(cols, cx + reach); c++) {
        const q = ((r - cr) ** 2 + (c - cx) ** 2) / (2 * radius * radius);
        speed[r * cols + c] -= power * (1 - q) * Math.exp(-q);
      }
  }

  // Long, slow waves that cross the whole pond.
  const swell = (x: number, z: number) =>
    0.55 * Math.sin(TAU * (x / 330 - t / 8.5) + z * 2.4) +
    0.3 * Math.sin(TAU * (x / 520 + t / 12) - z * 3.3 + 1) +
    0.15 * Math.sin(TAU * (x / 190 - t / 6.5) + z * 5 + 2);

  function step() {
    t += STEP;
    // A press rises over 48 steps instead of striking the surface.
    presses = presses.filter((p) => {
      push(p.x, p.y, 0.03 * Math.sin((Math.PI * ++p.n) / 48) ** 2, 4.4);
      return p.n < 48;
    });
    const h = height, v = speed;
    for (let r = 0; r < ROWS; r++) {
      const up = r ? -cols : 0, down = r < ROWS - 1 ? cols : 0;
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c, left = c ? -1 : 0, right = c < cols - 1 ? 1 : 0;
        const pull = h[i + up] + h[i + down] + h[i + left] + h[i + right] - 4 * h[i];
        v[i] = (v[i] + 0.11 * pull - 0.0012 * h[i]) * damping[i];
      }
    }
    // Viscosity: takes out jagged detail and leaves the broad movement.
    for (let r = 1; r < ROWS - 1; r++) for (let c = 1; c < cols - 1; c++) {
      const i = r * cols + c;
      v[i] += 0.06 * (v[i - 1] + v[i + 1] + v[i - cols] + v[i + cols] - 4 * v[i]);
    }
    for (let i = 0; i < h.length; i++) h[i] += v[i];
  }

  // Reads a grid between rows.
  const at = (r: number, c: number, grid = height) => {
    const a = r | 0, b = Math.min(ROWS - 1, a + 1), f = r - a;
    return grid[a * cols + c] * (1 - f) + grid[b * cols + c] * f;
  };

  function draw() {
    if (!W) return;
    const tide = 0.5 - 0.5 * Math.cos((TAU * t) / CYCLE);
    const level = smooth(0, 3.5, t) * (0.62 + 0.38 * Math.exp(-t / 16));
    const reach = W * (0.24 + 0.34 * tide), middle = lodge.x + lodge.w / 2;
    const open = Array.from({ length: SHADES + 1 }, () => new Path2D());
    const mirror = Array.from({ length: SHADES + 1 }, () => new Path2D());

    for (let n = 1; n <= LINES; n++) {
      const z = n / LINES, r = z * (ROWS - 1), depth = deep * Math.pow(z, 1.55), y0 = horizon + depth;
      const fade = 1 - smooth(0.55, 1, z), far = reach * (1 - 0.3 * z), glow = level * (0.2 + 0.42 * tide);
      let py = 0, pm = 0, po = 0, la = 0, lb = 0; // la, lb: shade each stroke is on
      for (let c = 0; c < cols; c++) {
        const x = c * CELL, flow = level * swell(x, z), e = at(r, c);
        const slope = at(r, Math.min(cols - 1, c + 1)) - at(r, Math.max(0, c - 1));
        const breeze = Math.sin(x * 0.021 + t * 0.7 + z * 9) * Math.sin(x * 0.008 - t * 0.43 + z * 23);
        const y = y0 - e * (1 + 16 * z) - flow * (0.6 + 6.5 * z) - breeze * 0.5 * z;
        // The reflection is the lodge seen through a moving surface.
        const seen = lodgeAt(x + slope * 60 + flow * 13 * z + breeze * 5 * z) * REFLECTION - depth + e * 30 + flow * 5 * z;
        const wash = glow * (1 - smooth(far * 0.3, far, Math.abs(x - middle + 24 * Math.sin(z * 7 + t * 0.35))));
        const stir = 0.9 * smooth(0.02, 0.75, Math.hypot(e * 2.2, slope * 4, at(r, c, speed) * 8));
        const m = Math.round(SHADES * smooth(-3, 12, seen) * (1 - 0.6 * z));
        const o = Math.round(SHADES * Math.min(1, Math.max(stir, wash * (0.78 + 0.22 * flow))) * fade);
        if (c) {
          const a = (m + pm) >> 1, b = (o + po) >> 1;
          if (a) { if (a !== la) mirror[a].moveTo(x - CELL, py); mirror[a].lineTo(x, y); }
          if (b > a) { if (b !== lb) open[b].moveTo(x - CELL, py); open[b].lineTo(x, y); }
          la = a; lb = b > a ? b : 0;
        }
        py = y; pm = m; po = o;
      }
    }

    g!.clearRect(0, 0, W, H);
    g!.lineJoin = 'round';
    const surface = new Path2D();
    for (let c = 0; c < cols; c++) {
      const x = Math.min(W, c * CELL);
      surface.lineTo(x, horizon - (height[c] * 2.2 + level * swell(x, 0) * 0.9) * shore(x));
    }
    const body = new Path2D(surface);
    body.lineTo(W, H); body.lineTo(0, H); body.closePath();
    g!.fillStyle = water; g!.fill(body);
    for (let i = 1; i <= SHADES; i++) {
      g!.globalAlpha = (0.5 * i) / SHADES; g!.strokeStyle = foam; g!.lineWidth = 1; g!.stroke(open[i]);
      g!.globalAlpha = (0.75 * i) / SHADES; g!.strokeStyle = foam; g!.lineWidth = 1.1; g!.stroke(mirror[i]);
    }
    g!.globalAlpha = 1; g!.lineWidth = 1.6;
    g!.strokeStyle = ink; g!.stroke(surface);
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    owed += Math.min(0.05, (now - last) / 1000);
    last = now;
    while (owed >= STEP) { step(); owed -= STEP; }
    draw();
  }

  // Runs only while on screen, not paused, and motion is welcome.
  function update() {
    const go = visible && !held && !calm.matches && !document.hidden;
    if (go && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!go && raf) { cancelAnimationFrame(raf); raf = 0; }
    button.hidden = calm.matches;
  }

  let px: number | null = null, py = 0;
  const place = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  canvas.addEventListener('pointermove', (e) => {
    if (!raf) return;
    const [x, y] = place(e);
    if (px !== null && y > horizon - 14) {
      const d = Math.hypot(x - px, y - py), n = Math.min(12, Math.ceil(d / 8));
      for (let i = 1; i <= n; i++)
        push(px + ((x - px) * i) / n, py + ((y - py) * i) / n, Math.min(0.075, 0.012 + d * 0.003), 3);
    }
    px = x; py = y;
  });
  canvas.addEventListener('pointerleave', () => { px = null; });
  canvas.addEventListener('pointerdown', (e) => {
    if (!raf) return;
    const [x, y] = place(e);
    px = x; py = y;
    if (y > horizon - 14 && presses.length < 6) presses.push({ x, y, n: 0 });
  });
  button.addEventListener('click', () => {
    held = !held;
    button.textContent = held ? 'Play' : 'Pause';
    update();
  });

  new ResizeObserver(() => {
    const box = canvas.getBoundingClientRect();
    if (box.width !== W || box.height !== H) { size(); draw(); }
  }).observe(canvas);
  new IntersectionObserver((entries) => { visible = entries.at(-1)!.isIntersecting; update(); }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  calm.addEventListener('change', update);
  dark.addEventListener('change', () => { colors(); draw(); });

  colors(); size(); draw(); update();
  root.classList.add('live');
}

const pond = document.querySelector<HTMLElement>('[data-pond]');
if (pond) start(pond);
