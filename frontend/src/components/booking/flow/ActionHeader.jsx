"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { useHeightCssVar } from "@/hooks/useHeightCssVar";
import styles from "./ActionHeader.module.css";

/**
 * Sticky bar with Back and Close buttons above the big page title.
 * When the big title scrolls away, a small copy appears in the bar.
 */
export default function ActionHeader({ title, onBack, onClose }) {
  const barRef = useRef(null);
  const headingRef = useRef(null);
  const [showSmallTitle, setShowSmallTitle] = useState(false);

  useHeightCssVar(barRef, "--actionContainer-height");

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return undefined;

    const observer = new IntersectionObserver(([entry]) => setShowSmallTitle(entry.intersectionRatio <= 0.02), {
      threshold: Array.from({ length: 101 }, (_, i) => i / 100),
    });
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={barRef} className={styles.bar}>
        <div className={styles.left}>
          <button type="button" onClick={onBack} aria-label="Go back" className={styles.iconButton}>
            <ArrowLeft className={styles.icon} />
          </button>
          {showSmallTitle && <h4 className={styles.smallTitle}>{title}</h4>}
        </div>

        <button type="button" onClick={onClose} aria-label="Close" className={styles.iconButton}>
          <X className={styles.icon} />
        </button>
      </div>

      <h1 ref={headingRef}>{title}</h1>
    </>
  );
}
