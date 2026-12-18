"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/helpers/dom";

/**
 * Runs a GSAP setup function scoped to `ref`, skips it for reduced-motion users,
 * and reverts every tween on unmount.
 */
export function useGsapAnimation(ref, setup) {
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return undefined;

    const context = gsap.context(() => setup(element), element);
    return () => context.revert();
    // `setup` is intentionally read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
