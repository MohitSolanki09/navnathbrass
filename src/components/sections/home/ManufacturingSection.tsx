import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import styles from "./ManufacturingSection.module.css";

type ManufacturingProcess = {
  label: string;
  description: string;
  image: string;
  alt: string;
};

const processes: readonly ManufacturingProcess[] = [
  {
    label: "01 / PRECISION MACHINING",
    description: "Machined surfaces and threads are checked for fit.",
    image: "/images/home/manufacturing/precision-machining.webp",
    alt: "Precision machining of a brass component on an industrial lathe.",
  },
  {
    label: "02 / MATERIAL & DIMENSIONAL CHECKS",
    description: "Material and dimensions are reviewed against the order.",
    image: "/images/home/manufacturing/dimensional-checks.webp",
    alt: "Measurement of a brass component using a vernier caliper.",
  },
];

export default function ManufacturingSection() {
  return (
    <section
      id="manufacturing"
      className={styles.section}
      aria-labelledby="manufacturing-title"
    >
      <div className="site-container">
        <span className={styles.marker}>04 / MANUFACTURING &amp; QUALITY</span>
        <h2 id="manufacturing-title" className={styles.heading}>
          From raw brass to a precise finish.
        </h2>
        <div className={styles.grid}>
          {processes.map(({ label, description, image, alt }) => (
            <figure key={image}>
              <div className={styles.media}>
                {existsSync(join(process.cwd(), "public", image)) && (
                  <Image src={image} alt={alt} fill loading="lazy" className={styles.photo} />
                )}
              </div>
              <figcaption>
                <h3 className={styles.label}>{label}</h3>
                <p className={styles.description}>{description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
