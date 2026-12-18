"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGsapAnimation } from "@/hooks/useGsapAnimation";

/**
 * Moves every child marked with `data-parallax` from -distance to +distance px
 * while this wrapper scrolls through the viewport.
 */
export default function Parallax({ as: Tag = "div", distance = 20, id, className, children }) {
  const ref = useRef(null);

  useGsapAnimation(ref, (element) => {
    element.querySelectorAll("[data-parallax]").forEach((target) => {
      gsap.fromTo(
        target,
        { y: -distance },
        {
          y: distance,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
    });
  });

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
