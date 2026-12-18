import Link from "next/link";
import styles from "./Footer.module.css";

export default function FooterLinkColumn({ title, links }) {
  return (
    <div>
      <p className={styles.columnTitle}>{title}</p>
      <ul className={styles.linkList}>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className={`display ${styles.link}`}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
