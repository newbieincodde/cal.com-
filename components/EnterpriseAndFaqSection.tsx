"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import styles from "./EnterpriseAndFaqSection.module.scss";

const FAQS = [
  {
    q: "What is Cal.com and how does it work as a scheduling app?",
    a: "Cal.com connects to your calendars, checks real-time availability, and lets guests book a time via a single personal or team scheduling link.",
  },
  {
    q: "What makes Cal.com different from other scheduling apps?",
    a: "Cal.com is open-source, API-first, built for both humans and AI agents (via mcp.cal.com), and supports advanced team routing and white-labeling.",
  },
  {
    q: "How much does Cal.com cost and what's included in each plan?",
    a: "Individuals are free forever with unlimited event types. Teams start at $12/user/month and Organizations at $28/user/month billed annually.",
  },
  {
    q: "What are Cal.com's pricing plans, and is it good scheduling software for small businesses?",
    a: "Yes—small businesses start on the Free or Teams plan and get round-robin, routing forms, Stripe payments, and automated workflows.",
  },
  {
    q: "Can Cal.com be used as scheduling software for Healthcare, Sales, Support, and B2B teams?",
    a: "Yes. Cal.com is SOC 2, ISO 27001, GDPR, CCPA, and HIPAA compliant, trusted by high-growth B2B and healthcare teams.",
  },
];

export default function EnterpriseAndFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [question, setQuestion] = useState("");
  const [customReply, setCustomReply] = useState<string | null>(null);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setCustomReply(
      `Cal.com supports "${question.trim()}" out of the box with custom event types, team routing, and our Scheduling API.`
    );
    setQuestion("");
  };

  return (
    <>
      <section className={styles.enterprise}>
        <div className={styles.enterprise__grid}>
          <div>
            <span className={styles.enterprise__pill}>Enterprise</span>
            <h2 className={styles.enterprise__title}>
              Scheduling the whole company actually adopts.
            </h2>
            <p className={styles.enterprise__subtitle}>
              One organization for every team, inside the company and out: the
              same links, rules and admin controls, so the rollout sticks.
            </p>

            <div className={styles.enterprise__actions}>
              <a href="#cta" className={styles["enterprise__btn-primary"]}>
                Talk to sales ›
              </a>
              <a href="#pricing" className={styles["enterprise__btn-secondary"]}>
                Learn more
              </a>
            </div>

            <div className={styles.enterprise__checks}>
              <div className={styles["enterprise__check-item"]}>
                <CheckCircle2 size={14} />
                <span>SAML SSO and SCIM provisioning</span>
              </div>
              <div className={styles["enterprise__check-item"]}>
                <CheckCircle2 size={14} />
                <span>Audit log for every admin change</span>
              </div>
              <div className={styles["enterprise__check-item"]}>
                <CheckCircle2 size={14} />
                <span>99.99% uptime SLA</span>
              </div>
              <div className={styles["enterprise__check-item"]}>
                <CheckCircle2 size={14} />
                <span>Pay only for active members</span>
              </div>
            </div>

            <div className={styles.enterprise__badges}>
              {["ISO 27001", "SOC 2", "CCPA", "GDPR", "HIPAA"].map((b) => (
                <span key={b} className={styles["enterprise__comp-badge"]}>
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.enterprise__cards}>
            <div
              className={`${styles["enterprise__stat-card"]} ${styles["enterprise__stat-card--tilt-left"]}`}
            >
              <div
                className={styles["enterprise__stat-thumb"]}
                style={{ backgroundImage: "url(/images/story-deel.jpg)" }}
              />
              <p className={styles["enterprise__stat-brand"]}>d. Deel</p>
              <p className={styles["enterprise__stat-val"]}>
                From $500M to $1.5B+ ARR
              </p>
            </div>
            <div
              className={`${styles["enterprise__stat-card"]} ${styles["enterprise__stat-card--tilt-right"]}`}
            >
              <div
                className={styles["enterprise__stat-thumb"]}
                style={{ backgroundImage: "url(/images/story-retell.jpg)" }}
              />
              <p className={styles["enterprise__stat-brand"]}>Retell AI</p>
              <p className={styles["enterprise__stat-val"]}>
                10M+ calls handled per month
              </p>
            </div>
            <div
              className={`${styles["enterprise__stat-card"]} ${styles["enterprise__stat-card--span"]}`}
            >
              <div
                className={styles["enterprise__stat-thumb"]}
                style={{ backgroundImage: "url(/images/story-storyblok.jpg)" }}
              />
              <p className={styles["enterprise__stat-brand"]}>Storyblok</p>
              <p className={styles["enterprise__stat-val"]}>
                50% more demo efficiency
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faq}>
        <div className={styles.faq__grid}>
          <div>
            <h2 className={styles.faq__title}>
              Frequently asked
              <br />
              questions.
            </h2>
            <p className={styles.faq__subtitle}>
              The short ones are here. For anything else, ask below.
            </p>
            <div className={styles.faq__actions}>
              <a href="#cta" className={styles["faq__btn-primary"]}>
                Talk to sales ›
              </a>
              <a href="#demo" className={styles["faq__btn-secondary"]}>
                Get started ›
              </a>
            </div>
          </div>

          <div className={styles.faq__list}>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={styles.faq__item}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className={styles.faq__trigger}
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </button>
                  {isOpen && <p className={styles.faq__answer}>{item.a}</p>}
                </div>
              );
            })}

            <form onSubmit={handleAsk} className={styles.faq__ask}>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask anything else"
                className={styles["faq__ask-input"]}
              />
              <button
                type="submit"
                aria-label="Submit question"
                className="border-none bg-transparent text-zinc-400 hover:text-white cursor-pointer"
              >
                <ArrowRight size={16} />
              </button>
            </form>
            {customReply && (
              <div className={styles.faq__item}>
                <p className={`${styles.faq__answer} pt-4`}>{customReply}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={styles["final-cta"]}>
        <h2 className={styles["final-cta__title"]}>
          Scheduling for absolutely everyone.
        </h2>
        <p className={styles["final-cta__subtitle"]}>
          Free for individuals, no credit card, no usage limits. Connect a
          calendar, share a link, and let people book when it works for both of
          you.
        </p>
        <a href="#cta" className={styles["final-cta__btn"]}>
          Get started for free
        </a>
        <a href="#demo" className={styles["final-cta__sublink"]}>
          or talk to sales
        </a>

        <div className={styles["final-cta__ratings"]}>
          <div className={styles["final-cta__rating"]}>
            <strong>4.5</strong>
            <span>★★★★★ Trustpilot</span>
          </div>
          <div className={styles["final-cta__rating"]}>
            <strong>4.8</strong>
            <span>★★★★★ Product Hunt</span>
          </div>
          <div className={styles["final-cta__rating"]}>
            <strong>4.5</strong>
            <span>★★★★★ G2</span>
          </div>
        </div>
      </section>
    </>
  );
}
