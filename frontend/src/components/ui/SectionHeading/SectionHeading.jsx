import { cx } from "@/helpers/dom";
import styles from "./SectionHeading.module.css";

/**
 * Two-line section title: a plain first line and an italic accent second line.
 * size:  "sm" · "md" · "lg" · "xl" · "xxl"
 * tone:  "default" · "inverse" (white, for use on photos)
 * plainFirstLine: render line one in the body font (Team section)
 * reveal: mark lines for the <Reveal> scroll animation
 */
export default function SectionHeading({
  title,
  accent,
  size = "lg",
  tone = "default",
  plainFirstLine = false,
  reveal = false,
  className,
}) {
  const revealProps = reveal ? { "data-reveal": "" } : {};

  return (
    <h2 className={cx(styles.heading, styles[size], styles[tone], className)}>
      <span {...revealProps} className={cx(styles.line, plainFirstLine ? styles.plain : "display")}>
        {title}
      </span>
      <span {...revealProps} className={cx(styles.line, styles.accent, "display")}>
        {accent}
      </span>
    </h2>
  );
}
