import { products } from "@/constants/products";
import ProductCard from "./ProductCard";
import styles from "./ProductsSection.module.css";

export default function ProductsSection() {
  return (
    <section id="products" className={styles.products} aria-labelledby="products-title">
      <div className="site-container">
        <div className={styles.intro}>
          <span className={styles.marker}>02 / PRODUCT PORTFOLIO</span>
          <h2 id="products-title" className={styles.heading}>Our Products</h2>
          <p className={styles.description}>
            Find the right brass product for your application, from machined
            inserts to stock for casting and recycling.
          </p>
        </div>
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.href} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
