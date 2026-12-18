"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGsapAnimation } from "@/hooks/useGsapAnimation";

/**
 * Fades + slides in every child marked with `data-reveal` when it scrolls into view.
 * Children can be Server Components; only this wrapper runs in the browser.
 */
export default function Reveal({ as: Tag = "div", duration = 2, className, children }) {
  const ref = useRef(null);

  useGsapAnimation(ref, (element) => {
    gsap.fromTo(
      element.querySelectorAll("[data-reveal]"),
      { y: -42, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration,
        ease: "power3.out",
        stagger: 0.14,
        scrollTrigger: { trigger: element, start: "top 95%", toggleActions: "play none none none" },
      },
    );
  });

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
