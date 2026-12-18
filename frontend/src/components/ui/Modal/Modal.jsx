"use client";

import { createPortal } from "react-dom";
import { cx } from "@/helpers/dom";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useIsMounted } from "@/hooks/useIsMounted";
import styles from "./Modal.module.css";

/**
 * Accessible dialog shell: portal, backdrop, Escape and backdrop-click to close.
 * The look of the panel comes from `className`; the backdrop from `backdrop`.
 * backdrop: "brand" (blurred blush-dark) · "dark" (blurred black) · "solid" (no blur)
 */
export default function Modal({
  open,
  onClose,
  labelledBy,
  backdrop = "brand",
  dismissible = true,
  layer = "modal",
  className,
  children,
}) {
  const isMounted = useIsMounted();
  useEscapeKey(onClose, open && dismissible);

  if (!isMounted || !open) return null;

  const handleBackdropMouseDown = (event) => {
    if (dismissible && event.target === event.currentTarget) onClose();
  };

  return createPortal(
    <div className={cx(styles.backdrop, styles[backdrop], styles[layer])} onMouseDown={handleBackdropMouseDown}>
      <div role="dialog" aria-modal="true" aria-labelledby={labelledBy} className={cx(styles.panel, className)}>
        {children}
      </div>
    </div>,
    document.body,
  );
}
