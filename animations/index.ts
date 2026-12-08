import type { PageKey } from "@/lib/pages";

type AnimationModule = { default: () => void };

/** Custom GSAP / WebGL code per page. Pages not listed only use Webflow interactions. */
export const animations: Partial<Record<PageKey, () => Promise<AnimationModule>>> = {
  home: () => import("./home"),
  "about-us": () => import("./about-us"),
  restratergy: () => import("./restratergy"),
  relabs: () => import("./relabs"),
  reacademy: () => import("./reacademy"),
  "coming-soon": () => import("./coming-soon"),
};
