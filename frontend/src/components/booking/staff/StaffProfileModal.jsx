"use client";

import Image from "next/image";
import { Star, X } from "lucide-react";
import { STAFF_PROFILE } from "@/content/staff";
import IconButton from "@/components/ui/IconButton/IconButton";
import Modal from "@/components/ui/Modal/Modal";
import StaffReviewCard from "./StaffReviewCard";
import styles from "./Staff.module.css";

const TITLE_ID = "staff-profile-title";

/** Profile with experience chips, bio and reviews. Opens when `staff` is set. */
export default function StaffProfileModal({ staff, onClose }) {
  return (
    <Modal open={Boolean(staff)} onClose={onClose} labelledBy={TITLE_ID} className={styles.modal}>
      {staff && (
        <>
          <div className={styles.modalHeader}>
            <div className={styles.modalHeaderText}>
              <h3 id={TITLE_ID} className={styles.modalTitle}>
                {staff.name}
              </h3>
              <p className={styles.modalSubtitle}>{staff.details}</p>
            </div>
            <IconButton label="Close" variant="surface" onClick={onClose}>
              <X className={styles.closeIcon} />
            </IconButton>
          </div>

          <div className={styles.modalBody}>
            <div className={styles.profileGrid}>
              <div className={styles.profilePhoto}>
                <Image
                  src={staff.img}
                  alt={staff.name}
                  width={140}
                  height={140}
                  sizes="(min-width: 640px) 140px, 96px"
                />
              </div>

              <div>
                <div className={styles.chips}>
                  {STAFF_PROFILE.chips.map((chip) => (
                    <span key={chip} className={styles.chip}>
                      {chip}
                    </span>
                  ))}
                </div>

                <div className={styles.about}>
                  <h4 className={styles.sectionTitle}>About</h4>
                  <p className={styles.bodyText}>{STAFF_PROFILE.about}</p>
                </div>
              </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.reviewsHeader}>
              <h4 className={styles.sectionTitle}>Reviews</h4>
              <div className={styles.rating}>
                <span className={styles.ratingValue}>{STAFF_PROFILE.rating}</span>
                <div className={styles.stars} aria-label={`Rated ${STAFF_PROFILE.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={styles.star} />
                  ))}
                </div>
                <span className={styles.ratingCount}>({STAFF_PROFILE.reviewCount})</span>
              </div>
            </div>

            <div className={styles.reviewList}>
              {STAFF_PROFILE.reviews.map((review) => (
                <StaffReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
