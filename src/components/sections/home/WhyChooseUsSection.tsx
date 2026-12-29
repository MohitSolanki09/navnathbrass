import styles from "./WhyChooseUsSection.module.css";

type Feature = {
  title: string;
  description: string;
};

const features: readonly Feature[] = [
  {
    title: "Quality Assurance",
    description: "Material and dimensional checks against agreed requirements.",
  },
  {
    title: "Precision Manufacturing",
    description: "Carefully controlled machining for consistent fit.",
  },
  {
    title: "Reliable Supply",
    description: "Order planning around material needs and delivery schedules.",
  },
  {
    title: "Customer-Centric Solutions",
    description: "Support with grades, dimensions and custom requirements.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className={styles.section} aria-labelledby="why-title">
      <div className="site-container">
        <span className={styles.marker}>03 / THE NAVNATH DIFFERENCE</span>
        <h2 id="why-title" className={styles.heading}>
          Why choose Navnath Brass
        </h2>
        <ol className={styles.features}>
          {features.map(({ title, description }, index) => (
            <li className={styles.feature} key={title}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")} /
              </span>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.description}>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
