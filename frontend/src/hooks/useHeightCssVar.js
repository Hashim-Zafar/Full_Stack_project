"use client";

import { useLayoutEffect } from "react";
import { setRootCssVar } from "@/helpers/dom";

/**
 * Publishes an element's height as a CSS variable on <html> so other
 * elements can offset themselves (sticky headers, bottom bars).
 * Resets the variable to 0px when `enabled` is false or on unmount.
 */
export function useHeightCssVar(ref, variableName, enabled = true) {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!enabled || !element) {
      setRootCssVar(variableName, "0px");
      return undefined;
    }

    const observer = new ResizeObserver(([entry]) => {
      const height = Math.ceil(entry?.borderBoxSize?.[0]?.blockSize ?? element.getBoundingClientRect().height);
      setRootCssVar(variableName, `${height}px`);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      setRootCssVar(variableName, "0px");
    };
  }, [ref, variableName, enabled]);
}
