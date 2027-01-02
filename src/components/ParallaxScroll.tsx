"use client";

import { useEffect } from "react";

/** How far to scroll, in pixels, before the header becomes a solid bar. */
const SCROLLED_AFTER = 40;

/**
 * Moves every element that has a `data-speed` attribute as the page scrolls.
 * 0 scrolls normally; higher values lag further behind, so they look further away.
 *
 * Elements rest in their designed position when they are centred on screen, or,
 * with `data-parallax-from="top"`, when the page is scrolled to the top.
 *
 * Also marks <html> with `data-scrolled` for the `scrolled:` styles.
 */
export default function ParallaxScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = [...document.querySelectorAll<HTMLElement>("[data-speed]")];
    let layers: { el: HTMLElement; speed: number; origin: number }[] = [];
    let frame = 0;

    const render = () => {
      frame = 0;
      document.documentElement.toggleAttribute(
        "data-scrolled",
        window.scrollY > SCROLLED_AFTER,
      );
      for (const { el, speed, origin } of layers) {
        el.style.translate = `0 ${((window.scrollY - origin) * speed).toFixed(1)}px`;
      }
    };

    const measure = () => {
      for (const el of elements) el.style.translate = "";
      layers = reducedMotion.matches
        ? []
        : elements.map((el) => {
            const box = el.getBoundingClientRect();
            const centre = box.top + window.scrollY + box.height / 2;
            return {
              el,
              speed: Number(el.dataset.speed),
              origin:
                el.dataset.parallaxFrom === "top"
                  ? 0
                  : centre - window.innerHeight / 2,
            };
          });
      render();
    };

    const onScroll = () => {
      frame ||= requestAnimationFrame(render);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    reducedMotion.addEventListener("change", measure);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      reducedMotion.removeEventListener("change", measure);
    };
  }, []);

  return null;
}
