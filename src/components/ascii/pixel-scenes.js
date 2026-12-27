// Scenes for PixelScene. scene(cols, rows, t) returns pixel(x, y) -> [r, g, b] in 0..1.
// Both stand on a waterline and are mirrored in moving water below it.
const { abs, atan2, exp, floor, hypot, max, min, sin, PI } = Math;
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const add = (a, b, k) => a.map((v, i) => v + b[i] * k);
const clamp01 = (v) => max(0, min(1, v));
const hash = (x, y) => {
  const n = sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - floor(n);
};

function gradient(stops, k) {
  const p = clamp01(k) * (stops.length - 1);
  const i = min(floor(p), stops.length - 2);
  return mix(stops[i], stops[i + 1], p - i);
}

// Wraps a scene drawn above the waterline (v < 0) with its reflection
function overWater(cols, rows, t, build) {
  const tall = rows > cols * 0.8;
  const horizon = floor(rows * (tall ? 0.62 : 0.78));
  const above = build(cols, horizon, tall);
  return (x, y) => {
    if (y < horizon) return above(x, y);
    const depth = y - horizon;
    const wave = sin(depth * 0.9 - t * 2.2) * (0.6 + depth * 0.09) + sin(depth * 0.37 + t * 1.3);
    const color = above(x + wave, horizon - 1 - depth * 1.15);
    const fade = 0.62 * (1 - (depth / (rows - horizon)) * 0.65);
    const glint = hash(floor(x / 3), depth + floor(t * 3) * 7) > 0.985 ? 0.25 : 0;
    return color.map((c) => c * fade + glint);
  };
}

const stars = (x, y, t) =>
  hash(x, y) > 0.992 ? 0.35 + 0.35 * sin(t * 2 + hash(y, x) * 40) : 0;

// Compliance Engine: a glowing page rises over the city while a beam fact-checks each line
export function compliance(cols, rows, t) {
  const sky = [[0.05, 0.03, 0.2], [0.2, 0.07, 0.42], [0.55, 0.15, 0.55], [0.98, 0.45, 0.5]];
  return overWater(cols, rows, t, (w, horizon, tall) => {
    const height = floor(horizon * (tall ? 0.7 : 0.86));
    const half = floor(height * (tall ? 0.36 : 0.4));
    const cx = floor(w / 2);
    const top = horizon - height;
    const fold = floor(half * 0.45);
    const step = max(3, floor(height / 11));
    const thick = max(1, floor(step * 0.45));
    const scan = ((t * 0.16) % 1.25) * height; // beam position from the page top
    const moonX = cx + half * 1.15;
    const moonY = top + height * 0.16;
    const moonR = height * 0.24;

    return (x, y) => {
      const px = x - cx;
      const py = y - top;
      const onPage = abs(px) <= half && py >= 0 && !(px > half - fold && py < px - half + fold);

      if (onPage) {
        const edge = abs(px) >= half - 0.5 || py < 1;
        const beam = exp(-abs(py - scan) / 1.6);
        let color = mix([0.13, 0.1, 0.3], [0.09, 0.06, 0.2], py / height);
        if (edge) color = [0.62, 0.6, 1];
        if (px > half - fold && py < fold) color = [0.42, 0.36, 0.8];

        const line = floor((py - step) / step);
        const inLine = py >= step && (py - step) % step < thick && line < 9;
        const left = -half + max(2, floor(half * 0.2));
        const length = half * (line === 0 ? 0.75 : 1.05 + 0.4 * hash(line, 3));
        if (inLine && px >= left && px <= left + length) {
          const checked = scan > py;
          const flagged = line === 3 || line === 6;
          color = !checked ? [0.5, 0.48, 0.75] : flagged ? [1, 0.22, 0.38] : [0.45, 1, 0.45];
        }
        // Verdict light at the end of each checked line
        if (inLine && line > 0 && scan > py && px >= half - max(3, half * 0.18) && px < half - 1)
          color = line === 3 || line === 6 ? [1, 0.35, 0.4] : [0.65, 1, 0.3];
        return add(color, [0.55, 1, 0.75], beam);
      }

      const k = y / horizon;
      let color = gradient(sky, k * k * 0.4 + k * 0.6);
      if (k < 0.6) color = add(color, [1, 1, 1], stars(x, y, t));

      const moon = hypot(x - moonX, y - moonY);
      color = moon < moonR ? [1, 0.92, 0.7] : add(color, [0.9, 0.45, 0.6], 0.5 * exp(-(moon - moonR) / (moonR * 0.6)));

      // Skyline
      const block = floor(x / 7);
      const roof = horizon * (0.1 + 0.27 * hash(block, 1));
      if (horizon - y < roof && x % 7 !== 6) {
        const lit = x % 2 === 1 && y % 3 === 1 && hash(x, y) > 0.55;
        color = lit ? [1, 0.75, 0.35] : [0.06, 0.03, 0.14];
      }

      // Beam spills out of both sides of the page
      const out = abs(px) - half;
      const spread = 0.8 + out * 0.09;
      if (py > -2 && scan < height)
        color = add(color, [0.3, 1, 0.65], 0.85 * exp(-abs(py - scan) / spread) * exp(-out / (w * 0.28)));
      return add(color, [0.5, 0.4, 1], 0.28 * exp(-max(0, out) / 5) * (py > 0 ? 1 : 0.3));
    };
  });
}

// MCP Gateway: requests stream across the water and through one neon portal
export function gateway(cols, rows, t) {
  const sky = [[0.01, 0.03, 0.12], [0.03, 0.1, 0.28], [0.08, 0.28, 0.45], [0.25, 0.65, 0.65]];
  return overWater(cols, rows, t, (w, horizon, tall) => {
    const radius = tall ? min(w * 0.36, horizon * 0.42) : horizon * 0.5;
    const cx = (w - 1) / 2;
    const cy = horizon - radius * 0.84;
    const ring = max(1.6, radius * 0.11);
    const streams = [-0.62, -0.32, 0, 0.32, 0.62];
    const colors = [[1, 0.35, 0.75], [1, 0.75, 0.3], [0.65, 1, 0.3], [0.4, 0.85, 1], [0.75, 0.5, 1]];

    return (x, y) => {
      const dx = x - cx;
      const dy = y - cy;
      const d = hypot(dx, dy);
      const angle = atan2(dy, dx);

      let color;
      if (d < radius - ring) {
        // Swirling tunnel with a bright core
        const k = d / (radius - ring);
        const swirl = 0.5 + 0.5 * sin(angle * 3 + 9 * k - t * 2.4);
        const rings = 0.5 + 0.5 * sin(22 * k - t * 4);
        color = mix([0.12, 0.05, 0.4], [0.2, 0.85, 1], swirl * 0.65 * k + rings * 0.22);
        color = add(color, [0.95, 1, 1], 1.15 * exp(-k * k * 11));
      } else if (d < radius + ring) {
        // Segmented ring with lights chasing round it
        const segment = floor(((angle + PI) / (2 * PI)) * 20);
        const chase = (segment + floor(t * 6)) % 5 === 0;
        const rim = abs(d - radius) > ring * 0.55;
        color = rim ? [0.35, 0.95, 1] : chase ? [0.75, 1, 0.35] : [0.08, 0.16, 0.34];
      } else {
        const k = y / horizon;
        color = gradient(sky, k * k);
        if (k < 0.7) color = add(color, [1, 1, 1], stars(x, y, t));

        // Far mountains
        const ridge = horizon * (0.13 + 0.07 * sin(x * 0.13) + 0.05 * sin(x * 0.31 + 2));
        if (horizon - y < ridge) color = [0.02, 0.07, 0.17];

        color = add(color, [0.15, 0.75, 1], 0.6 * exp(-(d - radius - ring) / (radius * 0.28)));
      }

      // Request streams curve in from both sides and meet at the core
      const reach = abs(dx) / (w / 2);
      const side = dx < 0 ? -1 : 1;
      for (let i = 0; i < streams.length; i++) {
        const path = streams[i] * radius * 1.15 * reach ** 1.4;
        const off = abs(dy - path);
        if (off > 1.6 || reach < 0.12) continue;
        const flow = (reach * 3 + t * 0.55 + i * 0.37 + (side > 0 ? 0.5 : 0)) % 1;
        const packet = flow < 0.16 ? 1 : 0;
        const tail = flow < 0.5 ? (0.5 - flow) * 0.9 : 0;
        if (packet) color = off < 1.1 ? add(colors[i], [1, 1, 1], 0.35) : add(color, colors[i], 0.5);
        else if (off < 0.6) color = add(color, colors[i], 0.18 + tail);
      }
      return color;
    };
  });
}
