"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react";
import styles from "./Navbar.module.scss";

const NAV_ITEMS = [
  { label: "Products", href: "#features", hasDropdown: true },
  { label: "Use cases", href: "#solutions", hasDropdown: true },
  { label: "AI", href: "#cal-ai", isAiPill: true },
  { label: "Features", href: "#features", hasDropdown: true },
  { label: "Resources", href: "#integrations", hasDropdown: true },
  { label: "Enterprise", href: "#pricing", hasDropdown: false },
  { label: "Pricing", href: "#pricing", hasDropdown: false },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.navbar__bar}>
        <div className={styles.navbar__inner}>
          <a href="#" className={styles.navbar__brand}>
            <span className={styles["navbar__brand-name"]}>Cal.com</span>
          </a>

          <nav className={styles.navbar__nav} aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`${styles.navbar__link} ${
                  item.isAiPill ? styles["navbar__link--ai"] : ""
                }`}
              >
                <span>{item.label}</span>
                {item.isAiPill && <ChevronUp size={13} />}
                {item.hasDropdown && <ChevronDown size={13} />}
              </a>
            ))}
          </nav>

          <div className={styles.navbar__actions}>
            <a href="#demo" className={styles.navbar__sales}>
              <span className={styles.navbar__avatars} aria-hidden="true">
                <img
                  src="./images/avatars/avatar-1.jpg"
                  alt=""
                  className={`${styles.navbar__avatar} ${styles["navbar__avatar--first"]}`}
                />
                <img
                  src="./images/avatars/avatar-2.jpg"
                  alt=""
                  className={`${styles.navbar__avatar} ${styles["navbar__avatar--second"]}`}
                />
              </span>
              <span>Talk to sales</span>
            </a>
            <a href="#demo" className={styles["navbar__btn--ghost"]}>
              Sign in
            </a>
            <a href="#cta" className={styles["navbar__btn--primary"]}>
              Get started
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={styles.navbar__toggle}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className={styles["navbar__mobile-menu"]}>
            <div className={styles["navbar__mobile-list"]}>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={styles["navbar__mobile-link"]}
                >
                  {item.label}
                </a>
              ))}
              <div className={styles["navbar__mobile-actions"]}>
                <a
                  href="#demo"
                  onClick={() => setMobileOpen(false)}
                  className={styles["navbar__mobile-btn--secondary"]}
                >
                  Sign in
                </a>
                <a
                  href="#cta"
                  onClick={() => setMobileOpen(false)}
                  className={styles["navbar__mobile-btn--primary"]}
                >
                  Get started
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
