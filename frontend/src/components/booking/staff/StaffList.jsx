"use client";

import { useCallback, useState } from "react";
import { ANY_PROFESSIONAL } from "@/config/booking";
import { STAFF, findStaffById } from "@/content/staff";
import { useCartStore } from "@/store/cart.store";
import StaffOptionCard from "./StaffOptionCard";
import StaffProfileModal from "./StaffProfileModal";
import styles from "./Staff.module.css";

/** Step 2 — pick a professional, or "Any professional". */
export default function StaffList() {
  const selectedId = useCartStore((state) => state.selectedProfessionalId);
  const toggleProfessional = useCartStore((state) => state.toggleProfessional);
  const [profileId, setProfileId] = useState(null);

  const closeProfile = useCallback(() => setProfileId(null), []);
  const profile = profileId ? findStaffById(profileId) : null;

  return (
    <>
      <div className={styles.list}>
        <StaffOptionCard
          name={ANY_PROFESSIONAL.name}
          details={ANY_PROFESSIONAL.details}
          isSelected={selectedId === ANY_PROFESSIONAL.id}
          onSelect={() => toggleProfessional(ANY_PROFESSIONAL.id, ANY_PROFESSIONAL.name)}
        />

        {STAFF.map((member) => (
          <StaffOptionCard
            key={member.id}
            name={member.name}
            details={member.details}
            img={member.img}
            isSelected={selectedId === member.id}
            onSelect={() => toggleProfessional(member.id, member.name)}
            onViewProfile={() => setProfileId(member.id)}
          />
        ))}
      </div>

      <StaffProfileModal staff={profile} onClose={closeProfile} />
    </>
  );
}
