import ProductInquiryForm from "@/components/common/ProductInquiryForm";
import { whatsappLink } from "@/utils/whatsapp";
import type { InquiryConfig } from "@/types/inquiry";
import styles from "./ProductInquirySection.module.css";

export default function ProductInquirySection({ config }: { config: InquiryConfig }) {
  const { slug, whatsappMessage, productName, category, title, fields, attachment,
    showSample, showClear, submitLabel } = config;
  return (
    <section id="product-inquiry" className={styles.section} aria-labelledby="inquiry-heading">
      <div className={`site-container ${styles.layout}`}>
        <div className={styles.intro}>
          <span className={styles.marker}>04 / REQUEST A QUOTATION</span>
          <h2 id="inquiry-heading" className={styles.heading}>Tell us what you need.</h2>
          <p>
            Send us your {productName.toLowerCase()} requirements so we can review the
            specifications, quantity and delivery needs with you.
          </p>
          <a role="link" {...whatsappLink(whatsappMessage)} className={styles.whatsapp}>
            WhatsApp Inquiry
          </a>
        </div>
        <ProductInquiryForm key={slug} config={{
          category, title, fields, submitLabel, showSample, showClear,
          ...(attachment ? { attachment } : {}),
        }} />
      </div>
    </section>
  );
}
