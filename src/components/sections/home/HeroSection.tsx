import Image from "next/image";
import { contactHref } from "@/config/site";
import styles from "./HeroSection.module.css";

export default function HeroSection({ hasProducts = false }: { hasProducts?: boolean }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Image
        src="/images/home/hero.webp"
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        className={styles.photo}
      />
      <div className="site-container">
        <div className={styles.message}>
          <p className={styles.eyebrow}>BRASS MANUFACTURING &amp; SUPPLY</p>
          <h1 id="hero-title" className={styles.heading}>
            Precision in Brass.{" "}
            <span>Excellence in Every <span>Detail.</span></span>
          </h1>
          <p className={styles.description}>
            Your Trusted Partner for Quality Brass Inserts, Rods, Billets &amp; Scrap.
          </p>
        </div>
        <div className={styles.actions}>
          <a
            className={`primary-button ${styles.explore}`}
            href={hasProducts ? "#products" : undefined}
            role="link"
            aria-disabled={!hasProducts}
            title={hasProducts ? undefined : "Products section coming soon"}
          >
            Explore Our Products
          </a>
          <a className={`primary-button ${styles.inquiry}`} href={contactHref}>
            Send an Inquiry
          </a>
        </div>
      </div>
    </section>
  );
}
