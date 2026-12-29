import { contactHref } from "@/config/site";
import styles from "./QuoteBannerSection.module.css";

export default function QuoteBannerSection() {
  return (
    <section id="quote" className={styles.banner} aria-labelledby="quote-title">
      <div className={`site-container ${styles.content}`}>
        <span className={styles.marker}>05 / LET’S TALK BRASS</span>
        <h2 id="quote-title" className={styles.heading}>
          Looking for Premium Brass Products?
        </h2>
        <p className={styles.description}>
          Tell us what you need and we’ll help you prepare a product-specific
          quotation request.
        </p>
        <div className={styles.actions}>
          <a className="primary-button" href={contactHref}>
            Get a Quote
          </a>
          <span
            className={`primary-button ${styles.whatsapp}`}
            role="link"
            aria-disabled="true"
            title="WhatsApp inquiries are currently unavailable"
          >
            WhatsApp Inquiry
          </span>
        </div>
      </div>
    </section>
  );
}
