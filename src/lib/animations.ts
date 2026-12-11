import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export { gsap, ScrollTrigger };

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function setupSmoothScroll() {
  const lenis = new Lenis({ autoRaf: false, lerp: 0.105 });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  const unsubscribe = lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);

  return {
    scrollTo(target: HTMLElement) {
      lenis.scrollTo(target);
    },
    destroy() {
      gsap.ticker.remove(tick);
      unsubscribe();
      lenis.destroy();
    },
  };
}
