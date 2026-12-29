"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navigation } from "@/constants/navigation";
import { contactHref } from "@/config/site";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    if (open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <div className={styles.menu}
      onKeyDown={(event) => { if (event.key === "Escape") close(); }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button type="button" ref={toggle} className={styles.toggle}
        aria-expanded={open} aria-controls="site-navigation"
        onClick={() => setOpen(!open)}>
        Menu
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16">
          <path d={open ? "M2 2l12 12M2 14 14 2" : "M0 3h16M0 8h16M0 13h16"}
            stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <nav id="site-navigation" aria-label="Main" className={styles.nav} data-open={open}>
        <div className={styles.links}>
          {navigation.map(({ href, label, available }) => available ? (
            <Link key={href} href={href} onClick={close}
              aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ) : (
            <span key={href} role="link" aria-disabled="true" title="Coming soon">{label}</span>
          ))}
        </div>
        <a className={`primary-button ${styles.contact}`} href={contactHref} onClick={close}>
          Contact Us
        </a>
      </nav>
    </div>
  );
}
