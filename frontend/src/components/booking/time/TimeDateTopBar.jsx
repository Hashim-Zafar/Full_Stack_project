"use client";

import Image from "next/image";
import { UserRound } from "lucide-react";
import { findStaffById } from "@/content/staff";
import { useCartStore } from "@/store/cart.store";
import DatePickerPopover from "./DatePickerPopover";
import styles from "./Time.module.css";

/** Shows who the booking is with, plus a calendar button to jump to any date. */
export default function TimeDateTopBar() {
  const professionalId = useCartStore((state) => state.selectedProfessionalId);
  const professionalName = useCartStore((state) => state.selectedProfessionalName);
  const staff = findStaffById(professionalId);

  return (
    <div className={styles.topBar}>
      <div className={styles.professionalPill}>
        <span className={styles.pillAvatar}>
          {staff ? <Image src={staff.img} alt={staff.name} width={28} height={28} /> : <UserRound size={16} />}
        </span>
        {professionalName}
      </div>

      <DatePickerPopover />
    </div>
  );
}
