import Image from "next/image";
import Link from "next/link";
import { contactHref, site } from "@/config/site";
import { home, products } from "@/constants/navigation";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`site-container ${styles.content}`}>
        <div className={styles.columns}>
          <div className={styles.company}>
            <Link href={home.href} aria-label={`${site.name} home`}>
              <Image src="/images/logo/logo.svg" alt={site.name} width={208}
                height={44} loading="eager" className={styles.logo} />
            </Link>
            <p>Brass manufacturing and supply.</p>
          </div>
          <nav aria-label="Quick links" className={styles.quick}>
            <h2>Quick Links</h2>
            <Link href={home.href}>{home.label}</Link>
            <a href={contactHref}>Contact Us</a>
          </nav>
          <nav aria-label="Products" className={styles.products}>
            <h2>Products</h2>
            {products.map(({ label, href, available }) => available ? (
              <Link key={href} href={href}>{label}</Link>
            ) : (
              <span key={href} role="link" aria-disabled="true" title="Coming soon">{label}</span>
            ))}
          </nav>
          <div className={styles.contact}>
            <h2>Contact</h2>
            <div>
              <a href={contactHref}>{site.email}</a>
              <p>[Phone / WhatsApp]</p>
              <p>[Factory address]</p>
            </div>
            <div className={styles.social}>
              <span>in&nbsp; LinkedIn</span>
              <span>WhatsApp</span>
            </div>
          </div>
        </div>
        <small>© {new Date().getFullYear()} {site.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
