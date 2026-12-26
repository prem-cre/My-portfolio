import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs) => {
  return twMerge(clsx(inputs));
};
// Prefix a public/ file with the deployment base path
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");
