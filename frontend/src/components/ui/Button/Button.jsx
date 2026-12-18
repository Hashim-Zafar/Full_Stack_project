import { cx } from "@/helpers/dom";
import LoadingDots from "../LoadingDots/LoadingDots";
import styles from "./Button.module.css";

/**
 * Text button.
 * variant: "primary" (brand fill) · "secondary" (white) · "danger" (brand fill, compact) · "soft" (white, full width)
 */
export default function Button({
  variant = "primary",
  fullWidth = false,
  isLoading = false,
  disabled = false,
  type = "button",
  className,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cx(styles.button, styles[variant], fullWidth && styles.fullWidth, className)}
      {...props}
    >
      {isLoading ? <LoadingDots /> : children}
    </button>
  );
}
