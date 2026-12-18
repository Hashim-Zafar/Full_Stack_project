import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel/EyebrowLabel";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import FounderQuote from "./FounderQuote";
import ShopStats from "./ShopStats";
import styles from "./About.module.css";

export default function About() {
  return (
    <Parallax as="section" id="about" distance={68} className={`container ${styles.section}`}>
      <div className={styles.card}>
        <div className={styles.content}>
          <Reveal className={styles.heading}>
            <EyebrowLabel reveal className={styles.eyebrow}>
              About Us
            </EyebrowLabel>
            <SectionHeading title="Rooted in calm." accent="Built on detail" size="sm" reveal />
          </Reveal>

          <Reveal className={styles.stats}>
            <ShopStats />
          </Reveal>
        </div>

        <FounderQuote />
      </div>
    </Parallax>
  );
}
