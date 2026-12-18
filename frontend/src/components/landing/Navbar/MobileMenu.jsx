"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { LANDING_NAV_ITEMS } from "@/content/landing";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import styles from "./Navbar.module.css";

const MENU_ID = "landing-mobile-menu";

/** Hamburger button + dropdown, shown below the md breakpoint. */
export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const close = useCallback(() => setIsOpen(false), []);

  useEscapeKey(close, isOpen);
  useOutsideClick(dropdownRef, close, isOpen);
  useBodyScrollLock(isOpen);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        className={styles.menuButton}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <>
          <button type="button" aria-hidden="true" tabIndex={-1} onClick={close} className={styles.menuBackdrop} />

          <div id={MENU_ID} ref={dropdownRef} className={styles.menuDropdown}>
            <div className={styles.menuCard}>
              <nav className={styles.menuLinks} aria-label="Mobile navigation">
                {LANDING_NAV_ITEMS.map((item) => (
                  <Link key={item.href} href={item.href} onClick={close} className={styles.menuLink}>
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link href={ROUTES.bookings} onClick={close} className={styles.menuBookNow}>
                Book Now
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
