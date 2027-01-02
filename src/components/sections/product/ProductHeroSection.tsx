import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { home } from "@/constants/navigation";
import type { ProductPage } from "@/types/productPage";
import styles from "./ProductHeroSection.module.css";

export default function ProductHeroSection({ product }: { product: ProductPage }) {
  const { hero, name, catalogNumber } = product;
  const photo = hero.image;
  return (
    <section className={styles.hero} aria-labelledby="product-title">
      {existsSync(join(process.cwd(), "public", photo)) && (
        <Image
          className={styles.photo}
          src={photo}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
        />
      )}
      <div className={`site-container ${styles.content}`}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumb}>
            <li><Link href={home.href}>{home.label}</Link></li>
            <li aria-current="page">
              <span aria-hidden="true">/</span> {name}
            </li>
          </ol>
        </nav>
        <span className={styles.marker}>PRODUCT CATALOG / {catalogNumber}</span>
        <h1 id="product-title" className={styles.title} style={{ maxWidth: hero.headingWidth }}>
          {hero.title}
        </h1>
        <p className={styles.description}>{hero.description}</p>
        <a className={`primary-button ${styles.quote}`} href="#product-inquiry">
          Request a Quote
        </a>
      </div>
    </section>
  );
}
