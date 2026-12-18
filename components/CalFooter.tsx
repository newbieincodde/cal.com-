import styles from "./TestimonialsAndCta.module.scss";

const FOOTER_COLUMNS = [
  {
    sections: [
      {
        title: "Products",
        links: [
          "Scheduling",
          "Companion app",
          "Events",
          "Discover",
          "Cal.ai",
          "Cal Video",
          "Cal Desktop",
          "Notes",
          "Calendar",
          "Cal Pay",
          "Enterprise",
        ],
      },
      {
        title: "Platform",
        links: ["Pricing", "Organizations", "Routing", "Workflows", "App Store"],
      },
    ],
  },
  {
    sections: [
      {
        title: "Features",
        links: [
          "Round-robin scheduling",
          "Collective events",
          "Dynamic group links",
          "Smart routing",
          "Recurring events",
          "Requires confirmation",
          "Instant meetings",
          "Out of office",
          "Payments",
          "No-show fees",
          "Embed",
          "Teams",
          "Webhooks",
          "SSO & SCIM",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Use cases",
        links: [
          "Sales",
          "Marketing",
          "Talent acquisition",
          "Customer support",
          "Higher education",
          "Telehealth",
          "Professional services",
          "Hiring marketplace",
          "Human resources",
          "Tutoring",
          "Healthcare",
          "Recruiting",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Developers",
        links: [
          "Docs",
          "API reference",
          "Integrate with Cal.com",
          "Scheduling API (coss.com)",
          "For AI agents",
          "Enterprise API",
          "GitHub",
          "llms.txt",
        ],
      },
      {
        title: "Contact",
        links: [
          "support@cal.com",
          "security@cal.com",
          "privacy@cal.com",
          "press@cal.com",
        ],
      },
      {
        title: "Tools",
        links: ["World clock", "Timezone converter", "Meeting planner"],
      },
    ],
  },
  {
    sections: [
      {
        title: "AI",
        links: [
          "Cal.ai",
          "Agent",
          "Assistant",
          "MCP server",
          "Grok Bot",
          "Cal Desktop",
        ],
      },
      {
        title: "Resources",
        links: [
          "Help docs",
          "FAQ",
          "Blog",
          "Customer stories",
          "Compare",
          "Cal.com vs Calendly",
          "Migrate to Cal.com",
          "Changelog",
          "Status",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Company",
        links: [
          "About",
          "Jobs",
          "Open startup",
          "Press",
          "Affiliate program",
          "Support",
          "Contact",
          "Get a demo",
          "Talk to sales",
          "Security",
          "Compliance",
          "Privacy",
          "Terms",
        ],
      },
    ],
  },
];

export default function CalFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div className={styles.footer__grid}>
          <div>
            <div className={styles.footer__brand}>Cal.com</div>
            <p className={styles.footer__mission}>
              Our mission is to connect a billion people by 2031 through
              calendar scheduling.
            </p>
            <div className={styles.footer__help}>
              <strong>Need help?</strong>
              <span>support@cal.com or visit cal.com/help</span>
            </div>
            <div className={styles.footer__status}>
              <span className={styles["footer__status-dot"]} />
              <span>All systems operational</span>
            </div>
            <div className={styles["footer__ask-ai"]}>
              <strong>Ask AI about Cal.com</strong>
              <div className={styles["footer__ai-links"]}>
                <a href="#cal-ai" className={styles.footer__link}>
                  Open in ChatGPT
                </a>
                <a href="#cal-ai" className={styles.footer__link}>
                  Open in Claude
                </a>
                <a href="#cal-ai" className={styles.footer__link}>
                  Open in Perplexity
                </a>
                <a href="#cal-ai" className={styles.footer__link}>
                  Open in Grok
                </a>
              </div>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col, colIdx) => (
            <div key={colIdx} className={styles["footer__col-group"]}>
              {col.sections.map((sec) => (
                <div key={sec.title}>
                  <h4 className={styles["footer__col-title"]}>{sec.title}</h4>
                  <ul className={styles["footer__col-list"]}>
                    {sec.links.map((label) => (
                      <li key={label}>
                        <a href="#" className={styles.footer__link}>
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className={styles.footer__bottom}>
          <div className={styles.footer__badges}>
            {["ISO 27001", "SOC 2", "CCPA", "GDPR", "HIPAA"].map((b) => (
              <span key={b} className={styles.footer__badge}>
                {b}
              </span>
            ))}
          </div>
          <div className={styles.footer__copy}>
            <p>© 2026 Cal.com, Inc. All rights reserved.</p>
            <p>Cal.com® and Cal® are registered trademarks of Cal.com, Inc.</p>
          </div>
        </div>
      </div>

      <div className={styles.footer__watermark} aria-hidden="true">
        Cal.com
      </div>
    </footer>
  );
}
