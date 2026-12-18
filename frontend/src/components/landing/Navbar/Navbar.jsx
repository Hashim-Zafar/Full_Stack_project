import Link from "next/link";
import { Phone } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { SHOP } from "@/config/shop";
import { LANDING_NAV_ITEMS } from "@/content/landing";
import BrandLogo from "../BrandLogo/BrandLogo";
import MobileMenu from "./MobileMenu";
import TopInfoBar from "./TopInfoBar";
import styles from "./Navbar.module.css";

/** Fixed landing header. Server-rendered; only the mobile menu is interactive. */
export default function Navbar() {
  return (
    <>
      {/* Keeps page content from sliding under the fixed header. */}
      <div className={styles.spacer} aria-hidden="true" />

      <header className={styles.header}>
        <TopInfoBar />

        <div className={styles.bar}>
          <div className={styles.inner}>
            <Link href={ROUTES.home} aria-label={SHOP.name}>
              <BrandLogo />
            </Link>

            <nav className={styles.links} aria-label="Primary navigation">
              {LANDING_NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className={styles.actions}>
              <Link href={ROUTES.bookings} className={styles.bookNow}>
                <span className={styles.bookNowIcon}>
                  <Phone size={16} />
                </span>
                <span>Book Now</span>
              </Link>

              <MobileMenu />
            </div>
          </div>

          <div className={styles.divider} aria-hidden="true" />
        </div>
      </header>
    </>
  );
}
