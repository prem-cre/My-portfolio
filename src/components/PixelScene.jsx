import { useEffect, useRef } from "react";
import { compliance, gateway } from "./ascii/pixel-scenes.js";

const scenes = { compliance, gateway };
const CELL = 3; // screen pixels per art pixel, including a 1px dark edge
const LEVELS = 6; // colour steps per channel
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const quantize = (value, threshold) =>
  (Math.min(LEVELS, Math.floor(Math.max(0, value) * LEVELS + threshold)) * 255) / LEVELS;

// Animated, dithered pixel art that adapts to its box. Runs only while visible.
export default function PixelScene({ name }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = scenes[name];
    let cols = 0;
    let rows = 0;
    let image;
    let timer;

    const draw = () => {
      if (!cols || !rows) return;
      const t = still ? 3 : performance.now() / 1000;
      const { data, width } = image;
      const pixel = scene(cols, rows, t);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const [r, g, b] = pixel(x, y);
          const threshold = BAYER[(y % 4) * 4 + (x % 4)];
          const R = quantize(r, threshold);
          const G = quantize(g, threshold);
          const B = quantize(b, threshold);
          for (let j = 0; j < CELL; j++) {
            for (let i = 0; i < CELL; i++) {
              const dim = i === CELL - 1 || j === CELL - 1 ? 0.55 : 1;
              const k = ((y * CELL + j) * width + x * CELL + i) * 4;
              data[k] = R * dim;
              data[k + 1] = G * dim;
              data[k + 2] = B * dim;
              data[k + 3] = 255;
            }
          }
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const resizeObserver = new ResizeObserver(() => {
      cols = Math.ceil(canvas.clientWidth / CELL);
      rows = Math.ceil(canvas.clientHeight / CELL);
      if (!cols || !rows) return;
      canvas.width = cols * CELL;
      canvas.height = rows * CELL;
      image = ctx.createImageData(canvas.width, canvas.height);
      draw();
    });
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting && !still) timer = setInterval(draw, 1000 / 12);
    });
    visibility.observe(canvas);

    return () => {
      clearInterval(timer);
      resizeObserver.disconnect();
      visibility.disconnect();
    };
  }, [name]);

  return <canvas ref={ref} aria-hidden="true" className="block h-full w-full" />;
}
