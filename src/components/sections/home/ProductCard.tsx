import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { Product } from "@/constants/products";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }: { product: Product }) {
  const { label, image, alt, number, description, available, href } = product;
  const hasImage = existsSync(join(process.cwd(), "public", image));

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {hasImage && (
          <Image
            src={image}
            alt={alt}
            fill
            loading="lazy"
            className={styles.photo}
            style={{ objectPosition: product.objectPosition }}
          />
        )}
      </div>
      <div className={styles.content}>
        <span className={styles.number}>{number}</span>
        <h3 className={styles.title}>{label}</h3>
        <p className={styles.description}>{description}</p>
        <a
          className={styles.link}
          role="link"
          href={available ? href : undefined}
          aria-disabled={!available}
          aria-label={`Explore More about ${label}`}
        >
          Explore More
        </a>
      </div>
    </article>
  );
}
