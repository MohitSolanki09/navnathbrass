"use client";

import { useEffect, useRef } from "react";
import { whatsappLink } from "@/utils/whatsapp";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton({ message }: { message: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const button = ref.current;
    if (!button) return;

    // Yield the corner to interactive controls when they scroll under the pill.
    function observeControls() {
      if (!button) return;
      const { left, top, right, bottom } = button.getBoundingClientRect();
      const overlapping = new Set<Element>();
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) overlapping.add(entry.target);
          else overlapping.delete(entry.target);
        }
        button.toggleAttribute("data-covered", overlapping.size > 0);
      }, {
        rootMargin: `${4 - top}px ${right - innerWidth + 4}px ${bottom - innerHeight + 4}px ${4 - left}px`,
      });
      document.querySelectorAll("main a, main button, main input, main select, footer a").forEach(control => {
        if (control !== button) observer.observe(control);
      });
      return observer;
    }

    let observer = observeControls();
    function refresh() {
      observer?.disconnect();
      observer = observeControls();
    }
    const resize = new ResizeObserver(refresh);
    resize.observe(button);
    window.addEventListener("resize", refresh);
    return () => {
      observer?.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", refresh);
    };
  }, [message]);

  return (
    <a ref={ref} role="link" aria-label="WhatsApp Inquiry" className={styles.button} {...whatsappLink(message)}>
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
}
