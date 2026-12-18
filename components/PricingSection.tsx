"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import styles from "./PricingSection.module.scss";

const PLANS = [
  {
    name: "Individuals",
    priceMonthly: "$0",
    priceYearly: "$0",
    period: "Free forever",
    desc: "For individuals who want effortless online scheduling.",
    features: [
      "Unlimited event types",
      "Multiple calendar connections",
      "Cal Video & Google Meet",
      "Workflows & email reminders",
    ],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Teams",
    priceMonthly: "$15",
    priceYearly: "$12",
    period: "/ user / month",
    desc: "For growing teams needing round-robin and collective scheduling.",
    features: [
      "Everything in Individuals",
      "Round-robin & collective events",
      "Routing forms & team workflows",
      "Remove Cal.com branding",
      "Stripe payments",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Organizations",
    priceMonthly: "$37",
    priceYearly: "$28",
    period: "/ user / month",
    desc: "For companies requiring sub-domains, SSO, and compliance.",
    features: [
      "Everything in Teams",
      "Custom subdomain & white-label",
      "SAML SSO & SCIM provisioning",
      "SOC 2, HIPAA & priority support",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export default function PricingSection() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className={styles.pricing}>
      <div className={styles.pricing__container}>
        <div className={styles.pricing__header}>
          <h2 className={styles.pricing__title}>
            Simple pricing, free to start
          </h2>
          <p className={styles.pricing__subtitle}>
            Start free as an individual, scale up with your team anytime.
          </p>

          <div className={styles.pricing__toggle}>
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`${styles["pricing__toggle-btn"]} ${
                !yearly ? styles["pricing__toggle-btn--active"] : ""
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`${styles["pricing__toggle-btn"]} ${
                yearly ? styles["pricing__toggle-btn--active"] : ""
              }`}
            >
              Annual
              <span className={styles.pricing__discount}>-20%</span>
            </button>
          </div>
        </div>

        <div className={styles.pricing__grid}>
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`${styles["pricing-card"]} ${
                plan.highlighted ? styles["pricing-card--highlighted"] : ""
              }`}
            >
              <div>
                <div className={styles["pricing-card__top"]}>
                  <h3 className={styles["pricing-card__name"]}>{plan.name}</h3>
                  {plan.highlighted && (
                    <span className={styles["pricing-card__badge"]}>
                      Most popular
                    </span>
                  )}
                </div>

                <div className={styles["pricing-card__price-row"]}>
                  <span className={styles["pricing-card__price"]}>
                    {yearly ? plan.priceYearly : plan.priceMonthly}
                  </span>
                  <span className={styles["pricing-card__period"]}>
                    {plan.period}
                  </span>
                </div>

                <p className={styles["pricing-card__desc"]}>{plan.desc}</p>

                <ul className={styles["pricing-card__features"]}>
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className={styles["pricing-card__feature-item"]}
                    >
                      <Check
                        size={16}
                        className={styles["pricing-card__check"]}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#cta" className={styles["pricing-card__cta"]}>
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
