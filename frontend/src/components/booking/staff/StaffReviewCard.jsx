import styles from "./Staff.module.css";

export default function StaffReviewCard({ review }) {
  return (
    <div className={styles.review}>
      <div className={styles.reviewTop}>
        <p className={styles.reviewName}>{review.name}</p>
        <div className={styles.reviewMeta}>
          <span className={styles.reviewDate}>{review.date}</span>
          <span className={styles.reviewRating}>{review.rating}.0</span>
        </div>
      </div>
      <p className={styles.reviewText}>{review.text}</p>
    </div>
  );
}
