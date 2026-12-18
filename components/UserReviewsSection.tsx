"use client";

import { useState } from "react";
import styles from "./UserReviewsSection.module.scss";

const REVIEWS = [
  {
    quote:
      "Thrilled with this scheduling app—it's a game-changer. The intuitive interface and advanced features streamline my time management. P.s. Way better than Calendly.",
    name: "Mickey",
    source: "on Trustpilot",
    avatar: "./images/avatars/avatar-8.jpg",
  },
  {
    quote:
      "I just migrated from calendly to cal.com I'm liking it so far. I like that cal is OSS and my sub to calendly was coming up for renewal so I thought I'd check it out. Looks good.",
    name: "Kent C. Dodds",
    source: "@kentcdodds on X",
    avatar: "./images/avatars/avatar-10.jpg",
  },
  {
    quote: "2 days of using @calcom is enough to never look back at calendly",
    name: "Anuvesh Singh",
    source: "@singh_anuvesh on X",
    avatar: "./images/avatars/avatar-11.jpg",
  },
  {
    quote:
      "Without a doubt the best calendar/scheduling application I have ever used. It has all of the advanced features I need while also being insanely intuitive.",
    name: "davidvkimball",
    source: "on Trustpilot",
    avatar: "./images/avatars/avatar-12.jpg",
  },
  {
    quote:
      "(finally) made the move to @calcom after I couldn't find how to edit events in the calendly dashboard and I must say - dash is 10/10 Bravo @peer_rich and team!",
    name: "Ant Wilson",
    source: "@AntWilson on X",
    avatar: "./images/avatars/avatar-13.jpg",
  },
  {
    quote:
      "One of the best tools for scheduling and my favorite after so many other options tried.",
    name: "Denis",
    source: "on Product Hunt",
    avatar: "./images/avatars/avatar-14.jpg",
  },
  {
    quote:
      "More elegant than Calendly, more open than Savvycal, cal.com works and it feels just right.",
    name: "flo merian",
    source: "on Product Hunt",
    avatar: "./images/avatars/avatar-15.jpg",
  },
  {
    quote:
      "Amazing. I've been sharing it with everyone I know. It's helped me create more events spontaneously, because of how smooth it is compared to Calendly.",
    name: "Ben",
    source: "on Product Hunt",
    avatar: "./images/avatars/avatar-16.jpg",
  },
  {
    quote:
      "Just gave it a go and it's definitely the easiest meeting I've ever scheduled! No context switching, no distractions, and works even better on mobile too.",
    name: "Aria Minaei",
    source: "on Product Hunt",
    avatar: "./images/avatars/avatar-3.jpg",
  },
];

export default function UserReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? REVIEWS : REVIEWS.slice(0, 6);

  return (
    <>
      <section className={styles["quote-block"]}>
        <blockquote className={styles["quote-block__text"]}>
          “I think Cal.com has a very good chance of creating a new category
          around being both great and well designed.”
        </blockquote>
        <div className={styles["quote-block__author-row"]}>
          <img
            src="./images/avatars/avatar-1.jpg"
            alt="Guillermo Rauch"
            className={styles["quote-block__avatar"]}
          />
          <div>
            <p className={styles["quote-block__author"]}>Guillermo Rauch</p>
            <p className={styles["quote-block__role"]}>CEO, Vercel</p>
          </div>
        </div>
      </section>

      <section className={styles.reviews}>
        <h2 className={styles.reviews__title}>
          See why our users
          <br />
          love Cal.com.
        </h2>
        <p className={styles.reviews__subtitle}>
          Read the impact we&apos;ve had from those who matter most: our
          customers.
        </p>

        <div className={styles.reviews__grid}>
          {visible.map((rev) => (
            <article key={rev.name} className={styles["review-card"]}>
              <p className={styles["review-card__quote"]}>{rev.quote}</p>
              <div className={styles["review-card__footer"]}>
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className={styles["review-card__avatar"]}
                />
                <div>
                  <p className={styles["review-card__name"]}>{rev.name}</p>
                  <p className={styles["review-card__source"]}>{rev.source}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles["reviews__more-wrap"]}>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className={styles["reviews__more-btn"]}
          >
            {showAll ? "Show less" : "Show more"}
          </button>
        </div>
      </section>
    </>
  );
}
