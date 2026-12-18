import Image from "next/image";
import { UserRound } from "lucide-react";
import { cx } from "@/helpers/dom";
import styles from "./Staff.module.css";

/** A selectable professional row. Without `img` a generic person icon is shown. */
export default function StaffOptionCard({ name, details, img, isSelected, onSelect, onViewProfile }) {
  return (
    <div className={cx(styles.card, isSelected && styles.cardSelected)}>
      <div className={styles.cardLeft}>
        <div className={styles.avatar}>
          {img ? (
            <Image src={img} alt={name} width={46} height={46} sizes="46px" className={styles.avatarImage} />
          ) : (
            <UserRound className={styles.avatarIcon} />
          )}
        </div>

        <div className={styles.cardText}>
          <h4 className={styles.name}>{name}</h4>
          <p className={styles.details}>{details}</p>
          {onViewProfile && (
            <button type="button" onClick={onViewProfile} className={styles.profileLink}>
              View profile
            </button>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isSelected}
        className={cx(styles.selectButton, isSelected && styles.selectButtonActive)}
      >
        {isSelected ? "Selected" : "Select"}
      </button>
    </div>
  );
}
