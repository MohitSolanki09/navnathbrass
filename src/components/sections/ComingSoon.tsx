import Image from "next/image";
import { site } from "@/config/site";
import styles from "./ComingSoon.module.css";

export default async function ComingSoon() {
  "use cache";

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(site.subject)}`;

  return (
    <main className={styles.page}>
      <div className={styles.brand}>
        <Image
          src="/images/logo/logo.svg"
          alt={site.name}
          width={145}
          height={31}
          unoptimized
          loading="eager"
        />
        <span>Launching Soon</span>
      </div>
      <div className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.label}>Crafted for Excellence</p>
          <h1><span>Coming</span> <span>Soon.</span></h1>
          <p className={styles.tagline}>
            Precision in Brass. Excellence in Every Detail.
          </p>
          <p className={styles.description}>
            Our new digital experience is taking shape. Discover a new way
            to connect with Navnath Brass.
          </p>
          <p className={styles.inquiry}>
            For business inquiries and product requirements, connect with us.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href={mailto}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"
                fill="none" stroke="currentColor" strokeWidth="1.7">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              Email Us
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
                fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M3 13 13 3M4 3h9v9" />
              </svg>
            </a>
            <a className={styles.email} href={mailto}>{site.email}</a>
          </div>
        </div>
        <div aria-hidden="true" className={styles.drawing}>
          <div className={styles.dial}>
            <div className={styles.ring}><div /></div>
          </div>
          <div className={styles.dust}><i /><i /><i /><i /><i /><i /></div>
        </div>
      </div>
      <footer className={styles.credits}>
        <small>© {new Date().getFullYear()} {site.name}. All Rights Reserved.</small>
      </footer>
    </main>
  );
}
