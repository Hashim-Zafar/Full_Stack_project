"use client";

import { useEffect } from "react";

/** Calls `onOutsideClick` when the user presses the mouse outside `ref`, while `enabled`. */
export function useOutsideClick(ref, onOutsideClick, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    const handleMouseDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) onOutsideClick();
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [ref, onOutsideClick, enabled]);
}
