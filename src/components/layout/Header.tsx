import Image from "next/image";
import Link from "next/link";
import { home } from "@/constants/navigation";
import { site } from "@/config/site";
import Navbar from "./Navbar";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`site-container ${styles.row}`}>
        <Link href={home.href} aria-label={`${site.name} home`}>
          <Image src="/images/logo/logo.svg" alt={site.name} width={200}
            height={43} loading="eager" className={styles.logo} />
        </Link>
        <Navbar />
      </div>
    </header>
  );
}
