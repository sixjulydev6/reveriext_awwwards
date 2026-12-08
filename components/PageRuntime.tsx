"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { animations } from "@/animations";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { pages, type PageKey } from "@/lib/pages";

let started = false;

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

function startSmoothScroll() {
  const lenis = new Lenis({
    lerp: 0.08,
    wheelMultiplier: 1.2,
    gestureOrientation: "vertical",
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/**
 * Starts Webflow interactions, smooth scroll and the page's own animations.
 *
 * Runs after hydration because all of these change the DOM directly. They can
 * only be started once per document, so internal links must stay plain <a>
 * tags (full page load), not next/link.
 */
export default function PageRuntime({ page }: { page: PageKey }) {
  useEffect(() => {
    if (started) return;
    started = true;

    const { webflowPageId, scripts } = pages[page];
    document.documentElement.setAttribute("data-wf-page", webflowPageId);
    // Webflow's bundles read GSAP from window.
    Object.assign(window, { gsap, ScrollTrigger });

    const animation = animations[page]?.();
    Promise.all(scripts.map(loadScript))
      .catch(console.error)
      .then(async () => {
        startSmoothScroll();
        (await animation)?.default();
      })
      .catch(console.error);
  }, [page]);

  return null;
}
