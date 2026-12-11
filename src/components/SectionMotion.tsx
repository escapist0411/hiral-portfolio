"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/animations";

const REVEALS = [
  "#about .section-heading, #about .about-lede, #about .body-copy, #about .about-facts",
  "#expertise .section-heading, #expertise details",
  "#experience .section-heading, #experience .experience-list > li",
  "#education .section-heading, #education .degree-feature, #education .education-list > li, #education .certifications",
  "#contact .section-label, #contact h2, #contact .contact-actions > *, #contact .contact-details",
];

export default function SectionMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const focusReveals = new Map<HTMLElement, gsap.core.Tween>();
      REVEALS.forEach((selector) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((element, index) => {
          // Keep content already on screen visible when restoring a history entry or deep link.
          if (element.getBoundingClientRect().top < window.innerHeight) return;
          const tween = gsap.from(element, {
            opacity: 0,
            y: 14,
            duration: 0.54,
            delay: Math.min(index * 0.034, 0.17),
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: element, start: "top 93%", once: true },
          });
          focusReveals.set(element, tween);
        });
      });

      gsap.to(".portrait-motion", {
        y: -18,
        scale: 1.03,
        opacity: 0.12,
        ease: "none",
        scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true },
      });

      function revealFocus(event: FocusEvent) {
        if (!(event.target instanceof HTMLElement)) return;
        for (const [element, tween] of focusReveals) {
          if (element.contains(event.target)) tween.progress(1).scrollTrigger?.kill(false);
        }
      }

      function refreshDisclosures(event: Event) {
        if (event.target instanceof HTMLDetailsElement) ScrollTrigger.refresh(true);
      }

      document.addEventListener("focusin", revealFocus);
      document.addEventListener("toggle", refreshDisclosures, true);
      return () => {
        document.removeEventListener("focusin", revealFocus);
        document.removeEventListener("toggle", refreshDisclosures, true);
      };
    });

    return () => motion.revert();
  }, []);

  return null;
}
