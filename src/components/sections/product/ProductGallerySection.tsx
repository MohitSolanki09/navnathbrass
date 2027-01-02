import ProductGalleryCard from "@/components/common/ProductGalleryCard";
import type { ProductPage } from "@/types/productPage";
import styles from "./ProductGallerySection.module.css";

export default function ProductGallerySection({ items }: { items: ProductPage["gallery"] }) {
  return (
    <section id="product-gallery" className={styles.gallery} aria-labelledby="gallery-title">
      <div className="site-container">
        <span className={styles.marker}>02 / RANGE</span>
        <h2 id="gallery-title" className={styles.heading}>Product Gallery</h2>
        <div className={styles.grid}>
          {items.map((item) => (
            <ProductGalleryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
