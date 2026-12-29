import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import styles from "./AboutSection.module.css";

const photo = "/images/home/about.webp";

export default function AboutSection() {
  // Avoid exporting a broken image while the original Figma asset is pending.
  const hasPhoto = existsSync(join(process.cwd(), "public", photo));

  return (
    <section className={styles.about} aria-labelledby="about-heading">
      <div className={`site-container ${styles.layout}`}>
        <div className={styles.media}>
          {hasPhoto && (
            <Image
              src={photo}
              alt="A lathe cutting a brass component surrounded by curled brass shavings"
              fill
              loading="lazy"
              className={styles.photo}
            />
          )}
        </div>
        <div className={styles.copy}>
          <span className={styles.marker}>01 / ABOUT NAVNATH BRASS</span>
          <h2 id="about-heading" className={styles.heading}>
            Brass expertise,<br />
            built into every order.
          </h2>
          <p>
            Navnath Brass manufactures and supplies brass inserts, rods, billets
            and scrap. We work with customers to match the right material,
            dimensions and finish to the demands of each application.
          </p>
          <p className={styles.detail}>
            Precision machining, material selection and sorting help us supply
            brass to requirements customers can specify with confidence.
          </p>
        </div>
      </div>
    </section>
  );
}
