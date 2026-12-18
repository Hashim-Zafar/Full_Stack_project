"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "@/helpers/dom";
import styles from "./Faq.module.css";

/** One expandable question. The only client-side part of the FAQ section. */
export default function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = useId();

  return (
    <div className={styles.item}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className={styles.question}
      >
        <span className={styles.questionText}>{question}</span>
        <span className={cx(styles.chevron, isOpen && styles.chevronOpen)} aria-hidden="true">
          <ChevronDown className={styles.chevronIcon} />
        </span>
      </button>

      <div id={answerId} className={cx(styles.answer, isOpen && styles.answerOpen)}>
        <div className={styles.answerInner}>
          <p className={styles.answerText}>{answer}</p>
        </div>
      </div>
    </div>
  );
}
