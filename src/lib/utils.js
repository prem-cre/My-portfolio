import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs) => twMerge(clsx(inputs));

// Prefix a public/ file with the deployment base path
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");

// API routes only run on Vercel, so other hosts (GitHub Pages) call it directly
export const api = (path) =>
  (import.meta.env.BASE_URL === "/" ? "" : "https://my-portfolio-chi-one-54.vercel.app") + "/api/" + path;
