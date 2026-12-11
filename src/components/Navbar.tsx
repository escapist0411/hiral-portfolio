"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, profile } from "@/data/portfolio";
import { gsap, INTRO_COMPLETE, REDUCED_MOTION, ScrollTrigger, setupSmoothScroll } from "@/lib/animations";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null);
    const preference = window.matchMedia(REDUCED_MOTION);
    const desktop = window.matchMedia("(min-width: 901px)");
    let smooth: ReturnType<typeof setupSmoothScroll> | undefined;

    function syncMotion() {
      const intro = document.documentElement.dataset.intro;
      if (preference.matches || intro === "pending" || intro === "running") {
        smooth?.destroy();
        smooth = undefined;
      } else {
        smooth ??= setupSmoothScroll();
      }
    }

    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }

    function trackSection(trigger: ScrollTrigger) {
      if (progress.current) progress.current.style.transform = `scaleX(${trigger.progress})`;
      const readingLine = (header.current?.offsetHeight ?? 0) + 48;
      const current = trigger.progress >= 0.999 && trigger.end > 1
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);
      setActive(current?.id ?? "home");
    }

    function followAnchor(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && sections.find((section) => link.hash === `#${section.id}`);
      if (!target) return;

      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(history.state, "", link.hash);
      target.querySelector<HTMLElement>("h1, h2")?.focus({ preventScroll: true });

      if (smooth) smooth.scrollTo(target);
      else target.scrollIntoView();
    }

    syncMotion();
    const tracking = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: trackSection,
      onRefresh: trackSection,
    });

    preference.addEventListener("change", syncMotion);
    window.addEventListener(INTRO_COMPLETE, syncMotion);
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("click", followAnchor);

    return () => {
      preference.removeEventListener("change", syncMotion);
      window.removeEventListener(INTRO_COMPLETE, syncMotion);
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("click", followAnchor);
      tracking.kill();
      smooth?.destroy();
    };
  }, []);

  return (
    <header className="site-header" ref={header} onKeyDown={(event) => {
      if (event.key !== "Escape" || !open) return;
      setOpen(false);
      toggle.current?.focus();
    }}>
      <div className="site-width nav-inner">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>
          <span className="wordmark-mark" aria-hidden="true">HW</span>
          <span>{profile.name}</span>
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav id="main-navigation" aria-label="Main navigation" className={open ? "navigation is-open" : "navigation"}>
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
    </header>
  );
}
