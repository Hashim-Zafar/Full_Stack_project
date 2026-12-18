import { SHOP } from "@/config/shop";
import { STAFF } from "@/content/staff";
import EyebrowLabel from "@/components/ui/EyebrowLabel/EyebrowLabel";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import TeamMemberCard from "./TeamMemberCard";
import styles from "./Team.module.css";

export default function Team() {
  return (
    <section id="team" className={`container ${styles.section}`}>
      <div className={styles.header}>
        <EyebrowLabel className={styles.eyebrow}>{SHOP.name} Team</EyebrowLabel>
        <SectionHeading title="Crafted by" accent="calm hands" size="xl" plainFirstLine />
      </div>

      <div className={styles.grid}>
        {STAFF.map((member) => (
          <TeamMemberCard key={member.id} {...member} />
        ))}
      </div>
    </section>
  );
}
