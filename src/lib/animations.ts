import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export { gsap, ScrollTrigger };

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
export const INTRO_COMPLETE = "portfolio:intro-complete";

export function setupSmoothScroll() {
  const lenis = new Lenis({ autoRaf: false, lerp: 0.105, syncTouch: false });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  const unsubscribe = lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);

  return {
    scrollTo(target: HTMLElement) {
      // Resolve from the native position. ScrollTrigger refresh can move it before
      // Lenis receives the corresponding scroll event.
      const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(window.scrollY + target.getBoundingClientRect().top - padding - margin);
    },
    destroy() {
      gsap.ticker.remove(tick);
      unsubscribe();
      lenis.destroy();
    },
  };
}
