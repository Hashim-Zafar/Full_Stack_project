import Image from "next/image";
import { cx } from "@/helpers/dom";
import styles from "./Hero.module.css";

const GALLERY = [
  {
    src: "/images/hero-1.avif",
    alt: "Nail palette",
    shape: "side",
    sizes: "(max-width: 520px) 28vw, (max-width: 900px) 22vw, 280px",
  },
  {
    src: "/images/hero-2.avif",
    alt: "Colorful nails",
    shape: "middle",
    sizes: "(max-width: 520px) 34vw, (max-width: 900px) 28vw, 320px",
  },
  {
    src: "/images/hero-3.avif",
    alt: "Elegant nails",
    shape: "side",
    sizes: "(max-width: 520px) 28vw, (max-width: 900px) 22vw, 280px",
  },
];

/** Three arched photos; `data-parallax` lets the parent <Parallax> move them on scroll. */
export default function HeroGallery() {
  return (
    <div className={styles.galleryWrap}>
      <div className={styles.gallery}>
        {GALLERY.map((photo) => (
          <div key={photo.src} className={cx(styles.photo, styles[photo.shape])}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              sizes={photo.sizes}
              className={styles.image}
              data-parallax=""
            />
          </div>
        ))}
      </div>
    </div>
  );
}
