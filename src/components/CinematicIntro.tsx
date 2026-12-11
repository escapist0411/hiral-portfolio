"use client";

import { useEffect, useRef } from "react";
import { gsap, INTRO_COMPLETE, REDUCED_MOTION, ScrollTrigger } from "@/lib/animations";
import { createPortraitRenderer } from "@/lib/particles";

function getIntroElements(screen: HTMLDivElement | null, skip: HTMLButtonElement | null) {
  const page = document.querySelector<HTMLElement>("[data-intro-content]");
  const title = document.querySelector<HTMLElement>("#hero-title");
  const portrait = document.querySelector<HTMLElement>("[data-portrait-slot]");
  const image = portrait?.querySelector<HTMLImageElement>(".portrait-photo");
  const canvas = portrait?.querySelector("canvas");
  const backdrop = screen?.querySelector(".intro-backdrop");
  const glow = screen?.querySelector(".intro-point");
  const name = screen?.querySelector(".intro-name");
  const letters = screen?.querySelectorAll(".intro-letter");
  if (!screen || !skip || !page || !title || !portrait || !image || !canvas || !backdrop || !glow || !name || !letters?.length) return;
  return { screen, skip, page, title, portrait, image, canvas, backdrop, glow, name, letters };
}

export default function CinematicIntro({ firstName }: { firstName: string }) {
  const overlay = useRef<HTMLDivElement>(null);
  const skipButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "pending") return;
    const elements = getIntroElements(overlay.current, skipButton.current);
    if (!elements) return;
    const { screen, skip, page, title, portrait, image, canvas, backdrop, glow, name, letters } = elements;

    const reduced = window.matchMedia(REDUCED_MOTION);
    const mobile = window.matchMedia("(max-width: 620px)").matches;
    const timing = mobile
      ? { nameExit: 1.71, form: 2.06, settle: 3.53, reveal: 3.83, end: 4.77 }
      : { nameExit: 2.26, form: 2.79, settle: 4.81, reveal: 5.13, end: 6.07 };
    const progress = { value: 0 };
    const previouslyInert = page.inert;
    let animation: gsap.Context | undefined;
    let renderer: ReturnType<typeof createPortraitRenderer> | undefined;
    let layout: ResizeObserver | undefined;
    let visibility: IntersectionObserver | undefined;
    let watchdog: number | undefined;
    let inView = true;
    let complete = false;

    function finish() {
      if (complete) return;
      complete = true;
      const restoreFocus = document.activeElement === skip;
      window.clearTimeout(watchdog);
      layout?.disconnect();
      visibility?.disconnect();
      document.removeEventListener("visibilitychange", draw);
      renderer = undefined;
      canvas.width = canvas.height = 1;
      root.dataset.intro = "complete";
      page.inert = previouslyInert;
      animation?.revert();
      if (restoreFocus) title.focus({ preventScroll: true });
      window.dispatchEvent(new Event(INTRO_COMPLETE));
      ScrollTrigger.refresh();
    }

    function draw() {
      if (!document.hidden && inView) renderer?.draw(progress.value);
    }

    async function preparePortrait() {
      try {
        await image.decode();
        if (complete || progress.value >= 1) return;
        renderer = createPortraitRenderer(canvas, image);
        renderer.resize(portrait.getBoundingClientRect());
        layout = new ResizeObserver(([entry]) => {
          renderer?.resize(entry.contentRect);
          if (progress.value > 0) draw();
        });
        layout.observe(portrait);
        visibility = new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          if (inView && progress.value > 0) draw();
        });
        visibility.observe(portrait);
        if (progress.value > 0) draw();
      } catch {
        // The image remains the normal fallback if sampling cannot start.
        renderer = undefined;
        canvas.width = canvas.height = 1;
      }
    }

    function start() {
      if (complete) return;
      if (reduced.matches || document.hidden || window.scrollY > 4) return finish();
      root.dataset.intro = "running";
      page.inert = true;
      skip.focus({ preventScroll: true });
      watchdog = window.setTimeout(finish, (timing.end + 0.85) * 1000);
      const details = page.querySelectorAll("[data-intro-detail], .site-header");

      try {
        animation = gsap.context(() => {});
        animation.add(() => {
          gsap.timeline({ onComplete: finish })
            .set([image, canvas, title, ...details], { opacity: 0 }, 0)
            .set(title, { clipPath: "inset(-12% 100% -12% -4%)", y: 14 }, 0)
            .set(letters, {
              x: (index: number) => (index - (letters.length - 1) / 2) * (mobile ? 13 : 23),
              y: (index: number) => index % 2 ? -20 : 18,
              opacity: 0,
              filter: "blur(8px)",
            }, 0)
            .fromTo(glow, { opacity: 0, scale: 0.35 }, { opacity: 1, scale: 1.15, duration: 0.46 }, 0.08)
            .to(glow, { opacity: 0, scale: 0.65, duration: 0.48 }, 0.51)
            .to(letters, { x: 0, y: 0, opacity: 1, filter: "blur(0px)", duration: 0.7, stagger: 0.076, ease: "power3.out" }, 0.54)
            .to(name, { opacity: 0, scale: 1.045, y: -12, filter: "blur(8px)", duration: 0.55, ease: "power2.in" }, timing.nameExit)
            .to(backdrop, { opacity: 0, duration: 0.63, ease: "sine.inOut" }, timing.form - 0.17)
            .to(title, { opacity: 1, y: 0, clipPath: "inset(-12% -4% -12% -4%)", duration: 1.05, ease: "power3.out" }, timing.form - 0.13)
            .to(canvas, { opacity: 1, duration: 0.35 }, timing.form)
            .to(progress, { value: 1, duration: timing.settle - timing.form, ease: "none", onUpdate: draw }, timing.form)
            .to(canvas, { opacity: 0, duration: 0.8, ease: "sine.inOut" }, timing.reveal)
            .to(image, { opacity: 1, duration: 0.8, ease: "sine.inOut" }, timing.reveal)
            .fromTo(details, { y: 8 }, { opacity: 1, y: 0, duration: 0.44, ease: "power2.out" }, timing.end - 0.44);
        });

        void preparePortrait();
      } catch {
        finish();
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") finish();
      if (event.key === "Tab") {
        event.preventDefault();
        skip.focus({ preventScroll: true });
      }
    }

    function syncPreference() {
      if (reduced.matches) finish();
    }

    function restorePage(event: PageTransitionEvent) {
      if (event.persisted) finish();
    }

    const frame = window.requestAnimationFrame(start);
    skip.addEventListener("click", finish);
    screen.addEventListener("keydown", handleKey);
    window.addEventListener("pageshow", restorePage);
    reduced.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", draw);
    return () => {
      window.cancelAnimationFrame(frame);
      skip.removeEventListener("click", finish);
      screen.removeEventListener("keydown", handleKey);
      window.removeEventListener("pageshow", restorePage);
      reduced.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", draw);
      if (animation) finish();
    };
  }, []);

  return (
    <div className="intro-screen" ref={overlay} role="dialog" aria-modal="true" aria-label="Portfolio introduction">
      <div className="intro-backdrop" aria-hidden="true">
        <span className="intro-point" />
        <div className="intro-name">
          {[...firstName.toUpperCase()].map((letter, index) => <span key={index} className="intro-letter">{letter}</span>)}
        </div>
      </div>
      <button className="intro-skip technical" ref={skipButton} type="button">Skip intro</button>
    </div>
  );
}
