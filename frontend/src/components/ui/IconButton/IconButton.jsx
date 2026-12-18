import { cx } from "@/helpers/dom";
import styles from "./IconButton.module.css";

/**
 * Round button holding a single icon. Always pass `label` for screen readers.
 * size: "sm" (34px) · "md" (36px) · "lg" (40px)
 * variant: "surface" (blush background) · "white"
 */
export default function IconButton({
  label,
  size = "lg",
  variant = "white",
  type = "button",
  className,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx(styles.iconButton, styles[size], styles[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
