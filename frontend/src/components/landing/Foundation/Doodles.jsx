import { cx } from "@/helpers/dom";
import styles from "./Foundation.module.css";

const DOODLES = [
  {
    position: "left",
    strokeWidth: 4,
    paths: [
      "M32 52s-18-10.8-18-25a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 14.2-18 25-18 25Z",
      "M10 18l-6-2M12 10l-5-4M18 6l-2-6",
    ],
  },
  {
    position: "center",
    strokeWidth: 4,
    paths: [
      "M32 6c3 10-2 14 8 18s14-1 18 8c-10 3-14-2-18 8s1 14-8 18c-3-10 2-14-8-18S10 49 6 40c10-3 14 2 18-8S29 16 32 6Z",
    ],
  },
  {
    position: "right",
    strokeWidth: 5,
    paths: ["M10 20c10-8 18 8 28 0s18 8 16 18-18 2-20 12 10 10 20 4"],
  },
];

/** Floating hand-drawn heart, star and squiggle above the section title. */
export default function Doodles() {
  return (
    <div className={styles.doodles} aria-hidden="true">
      {DOODLES.map((doodle) => (
        <span key={doodle.position} className={cx(styles.doodle, styles[doodle.position])}>
          <svg viewBox="0 0 64 64" className={styles.doodleSvg}>
            {doodle.paths.map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke="currentColor"
                strokeWidth={doodle.strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>
        </span>
      ))}
    </div>
  );
}
