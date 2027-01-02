import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import styles from "./ProductGalleryCard.module.css";

export interface ProductGalleryItem {
  id: string;
  number: string;
  category: string;
  title: string;
  image: string;
  alt: string;
}

export default function ProductGalleryCard({ item }: { item: ProductGalleryItem }) {
  const { number, category, title, image, alt } = item;
  const hasImage = existsSync(join(process.cwd(), "public", image));

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {hasImage && (
          <Image src={image} alt={alt} fill loading="lazy" className={styles.photo} />
        )}
      </div>
      <div className={styles.caption}>
        <p className={styles.label}>{number} / {category}</p>
        <h3 className={styles.title}>{title}</h3>
      </div>
    </article>
  );
}
