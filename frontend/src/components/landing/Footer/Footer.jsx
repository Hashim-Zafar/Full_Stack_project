import { SHOP } from "@/config/shop";
import { LANDING_NAV_ITEMS, SOCIAL_LINKS } from "@/content/landing";
import BrandLogo from "../BrandLogo/BrandLogo";
import FooterLinkColumn from "./FooterLinkColumn";
import styles from "./Footer.module.css";

const CONTACT_LINES = [
  { icon: "↳", text: SHOP.phone },
  { icon: "⌁", text: SHOP.address },
  { icon: "✉", text: SHOP.email },
];

export default function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <div className={styles.panel}>
        <div className={styles.top}>
          <div>
            <BrandLogo tone="inverse" />
            <p className={styles.tagline}>{SHOP.tagline}</p>

            <div className={styles.contact}>
              {CONTACT_LINES.map((line) => (
                <p key={line.text} className={styles.contactLine}>
                  <span className={styles.contactIcon} aria-hidden="true">
                    {line.icon}
                  </span>
                  {line.text}
                </p>
              ))}
            </div>

            <div className={styles.hours}>
              <p className={styles.hoursLabel}>We’re Open:</p>
              <p className={styles.hoursValue}>{SHOP.hours}</p>
            </div>
          </div>

          <div className={styles.columns}>
            <FooterLinkColumn title="Menu" links={LANDING_NAV_ITEMS} />
            <FooterLinkColumn title="Follow Us" links={SOCIAL_LINKS} />
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()}, {SHOP.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
