import { ROUTES } from "@/config/routes";
import ArrowLink from "@/components/ui/ArrowLink/ArrowLink";
import Parallax from "@/components/motion/Parallax";
import HeroGallery from "./HeroGallery";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <Parallax as="section" distance={20} className="container">
      <div className={styles.wrapper}>
        <div className={styles.top}>
          <h1 className={styles.title}>
            Ready for nails <br />
            that feel <span className={styles.titleAccent}>like you?</span>
          </h1>

          <div className={styles.intro}>
            <p className={styles.lead}>
              Custom nail designs that reflect your <br className={styles.desktopBreak} />
              mood, style and everyday energy
            </p>

            <div className={styles.cta}>
              <ArrowLink href={ROUTES.bookings} variant="solid">
                Book Now
              </ArrowLink>
            </div>
          </div>
        </div>

        <HeroGallery />
      </div>
    </Parallax>
  );
}
