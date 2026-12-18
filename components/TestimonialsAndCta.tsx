"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import styles from "./TestimonialsAndCta.module.scss";

const STORIES = [
  {
    code: "d.",
    company: "Deel",
    headline: "Deel runs its entire company on Cal.com, from sales to support.",
    image: "./images/story-deel.jpg",
    builtWith:
      "Attribute-based routing, Round-robin, Routing forms, Workflows, Instant meetings",
    metrics: [
      { strong: "From $500M to $1.5B+", label: "ARR" },
      { strong: "From 12s to <2s", label: "page loads" },
      { strong: "6,000+", label: "hours saved per week" },
    ],
  },
  {
    code: "RA",
    company: "Retell AI",
    headline: "Retell AI powers millions of AI phone calls on Cal.com's API.",
    image: "./images/story-retell.jpg",
    builtWith: "API v2, Atoms, Embeds",
    metrics: [
      { strong: "10M+", label: "calls handled per month" },
      { strong: "2+ days", label: "of build time saved per customer" },
    ],
  },
  {
    code: "B",
    company: "Storyblok",
    headline: "Storyblok balances demo bookings across 40+ countries.",
    image: "./images/story-storyblok.jpg",
    builtWith: "Fixed round-robin, Teams, Cal Video",
    metrics: [
      { strong: "50%", label: "more demo efficiency" },
      { strong: "40+", label: "countries covered" },
    ],
  },
  {
    code: "K",
    company: "Kiaora",
    headline: "Kiaora runs mission-critical healthcare scheduling across states.",
    image: "./images/story-kiaora.jpg",
    builtWith: "Routing forms, Teams, Workflows",
    metrics: [
      { strong: "24 hours", label: "of admin work saved per month" },
      { strong: "Multi-state", label: "provider availability in one place" },
    ],
  },
];

export default function TestimonialsAndCta() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="solutions" className={styles.stories}>
      <h2 className={styles.stories__title}>
        Trusted by teams that meet at scale.
      </h2>
      <a href="#demo" className={styles.stories__btn}>
        Read stories ›
      </a>

      <div className={styles.stories__list}>
        {STORIES.map((story, idx) => {
          const isOpen = openIdx === idx;
          return (
            <article key={story.company} className={styles["story-item"]}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className={styles["story-item__trigger"]}
              >
                <div className={styles["story-item__left"]}>
                  <span className={styles["story-item__logo"]}>
                    {story.code}
                  </span>
                  <div>
                    <p className={styles["story-item__company"]}>
                      {story.company}
                    </p>
                    <h3 className={styles["story-item__headline"]}>
                      {story.headline}
                    </h3>
                  </div>
                </div>
                <span className={styles["story-item__chevron"]}>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </button>

              {isOpen && (
                <div className={styles["story-item__body"]}>
                  <div
                    className={styles["story-item__banner"]}
                    style={{ backgroundImage: `url(${story.image})` }}
                  >
                    <div className={styles["story-item__banner-inner"]}>
                      <div className={styles["story-item__footer"]}>
                        <div className={styles["story-item__metrics"]}>
                          {story.metrics.map((m) => (
                            <span
                              key={m.label}
                              className={styles["story-item__metric"]}
                            >
                              <strong>{m.strong}</strong> {m.label}
                            </span>
                          ))}
                        </div>
                        <a href="#cta" className={styles["story-item__read"]}>
                          Read the story ›
                        </a>
                      </div>
                    </div>
                  </div>
                  <p className={styles["story-item__built-with"]}>
                    <strong>Built with</strong> {story.builtWith}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
