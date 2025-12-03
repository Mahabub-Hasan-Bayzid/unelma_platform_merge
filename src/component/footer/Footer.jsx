"use client";

import { useState } from "react";
import styles from "./Footer.module.css";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [open, setOpen] = useState(null);

  const toggle = (index) => {
    setOpen(open === index ? null : index);
  };

  const sections = [
    {
      title: "Company",
      links: ["About us", "Our Services", "Case Studies", "Blogs", "Contact"],
    },
    {
      title: "Solutions",
      links: [
        "Platform Development",
        "Custom Software",
        "API Services",
        "Consulting",
        "Integrations",
      ],
    },
    {
      title: "Resources",
      links: [
        "Documentation",
        "Privacy Policy",
        "Terms of Service",
        "Careers",
        "Support",
      ],
    },
  ];

  return (
    <footer className={styles.footer}>
      {/* Subscribe Card */}
      <section className={styles.subscribeWrapper}>
        <div className={styles.subscribeCard}>
          <h2>Join our newsletter</h2>
          <p>
            Get expert insights, company news, and product updates directly in
            your inbox.
          </p>

          <div className={styles.subscribeForm}>
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </section>

      {/* Main Footer Grid */}
      <section className={styles.footerGrid}>
        {/* Branding */}
        <div className={styles.brand}>
          <h3>Unelma Platforms</h3>
          <p>
            We build modern, scalable, and intelligent software platforms for
            businesses across the globe.
          </p>
        </div>

        {/* Desktop Links */}
        {sections.map((sec, i) => (
          <div key={i} className={styles.linkColumn}>
            <h4>{sec.title}</h4>
            <ul>
              {sec.links.map((link, j) => (
                <li key={j}>{link}</li>
              ))}
            </ul>
          </div>
        ))}

        {/* Mobile Accordions */}
        <div className={styles.mobileAccordion}>
          {sections.map((sec, i) => (
            <div key={i} className={styles.accordionItem}>
              <button onClick={() => toggle(i)} className={styles.accordionBtn}>
                {sec.title}
                <span className={open === i ? styles.rotate : ""}>⌄</span>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.ul
                    className={styles.accordionContent}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {sec.links.map((link, j) => (
                      <li key={j}>{link}</li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <p>
          © {new Date().getFullYear()} Unelma Platforms — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
