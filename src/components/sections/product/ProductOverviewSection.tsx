import type { ProductPage } from "@/types/productPage";
import styles from "./ProductOverviewSection.module.css";

export default function ProductOverviewSection({ overview }: Pick<ProductPage, "overview">) {
  return (
    <section
      id="material-overview"
      className={styles.overview}
      aria-labelledby="material-overview-title"
    >
      <div className={`site-container ${styles.layout}`}>
        <div>
          <span className={styles.marker}>01 / MATERIAL OVERVIEW</span>
          <h2 id="material-overview-title" className={styles.heading}>
            {overview.title}
          </h2>
        </div>
        <p className={styles.description}>{overview.description}</p>
      </div>
    </section>
  );
}
