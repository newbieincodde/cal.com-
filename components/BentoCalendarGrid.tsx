"use client";

import { useState } from "react";
import { Check, Clock, MessageSquare, Zap } from "lucide-react";
import styles from "./BentoCalendarGrid.module.scss";

const ROUND_ROBIN_TEAM = [
  { avatar: "./images/avatars/avatar-4.jpg", name: "Felix", count: "3 this week" },
  { avatar: "./images/avatars/avatar-5.jpg", name: "Ida", count: "3 this week" },
  { avatar: "./images/avatars/avatar-6.jpg", name: "Pieter", count: "3 this week" },
];

export default function BentoCalendarGrid() {
  const [linkActive, setLinkActive] = useState(true);
  const [companySize, setCompanySize] = useState("Select");

  const routedTarget =
    companySize === "1-20"
      ? "Routed to SMB Sales"
      : companySize === "21-200"
        ? "Routed to Mid-Market AE"
        : companySize === "201+"
          ? "Routed to Enterprise Team"
          : "Routes on the answer";

  return (
    <section className={styles.bento}>
      <h2 className={styles.bento__title}>
        One calendar for
        <br />
        every way people meet.
      </h2>

      <div className={styles.bento__grid}>
        {/* 1. Booking pages */}
        <article className={`${styles["bento-card"]} ${styles["bento-card--wide"]}`}>
          <div className={styles["bento-card__stage"]}>
            <div className={styles["booking-mini"]}>
              <div className={styles["booking-mini__top"]}>
                <div>
                  <span className={styles["booking-mini__name"]}>
                    Intro call
                  </span>
                  <span className={styles["booking-mini__slug"]}>
                    /acme/intro
                  </span>
                  <div className="mt-1 flex items-center gap-1 text-[11px] text-zinc-400">
                    <Clock size={11} /> 30m · {linkActive ? "Active" : "Paused"}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Toggle booking link"
                  onClick={() => setLinkActive((prev) => !prev)}
                  className={styles["booking-mini__toggle"]}
                  style={{ opacity: linkActive ? 1 : 0.4 }}
                />
              </div>

              <div className={styles["booking-mini__slots"]}>
                <span className="text-xs font-semibold text-zinc-300 mr-1">
                  Thu 22
                </span>
                {["9:00am", "9:30am", "10:00am", "10:30am"].map((s) => (
                  <span key={s} className={styles["booking-mini__slot"]}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className={styles["bento-card__footer"]}>
            <h3 className={styles["bento-card__title"]}>Booking pages</h3>
            <p className={styles["bento-card__desc"]}>
              Share a link. They pick an hour you&apos;re free.
            </p>
          </div>
        </article>

        {/* 2. Routing */}
        <article className={`${styles["bento-card"]} ${styles["bento-card--narrow"]}`}>
          <div className={styles["bento-card__stage"]}>
            <div className={styles["routing-mini"]}>
              <div className={styles["routing-mini__box"]}>
                <label
                  htmlFor="bento-company-size"
                  className={styles["routing-mini__label"]}
                >
                  How many people work at your company?
                </label>
                <select
                  id="bento-company-size"
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className={styles["routing-mini__select"]}
                >
                  <option value="Select">Select</option>
                  <option value="1-20">1-20</option>
                  <option value="21-200">21-200</option>
                  <option value="201+">201+</option>
                </select>
              </div>
              <div className={styles["routing-mini__route"]}>
                {routedTarget}
              </div>
            </div>
          </div>
          <div className={styles["bento-card__footer"]}>
            <h3 className={styles["bento-card__title"]}>Routing</h3>
            <p className={styles["bento-card__desc"]}>
              One form sends each lead to the right person on the first try.
            </p>
          </div>
        </article>

        {/* 3. Round robin */}
        <article className={`${styles["bento-card"]} ${styles["bento-card--third"]}`}>
          <div className={styles["bento-card__stage"]}>
            <div className={styles["round-robin"]}>
              {ROUND_ROBIN_TEAM.map((m) => (
                <div key={m.name} className={styles["round-robin__member"]}>
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className={styles["round-robin__avatar"]}
                  />
                  <span className={styles["round-robin__name"]}>{m.name}</span>
                  <span className={styles["round-robin__count"]}>
                    {m.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles["bento-card__footer"]}>
            <h3 className={styles["bento-card__title"]}>Round robin</h3>
            <p className={styles["bento-card__desc"]}>
              Meetings spread across the team, so no one gets all of them.
            </p>
          </div>
        </article>

        {/* 4. Workflows */}
        <article className={`${styles["bento-card"]} ${styles["bento-card--two-thirds"]}`}>
          <div className={styles["bento-card__stage"]}>
            <div className={styles["workflow-mini"]}>
              <div className={styles["workflow-mini__node"]}>
                <div className={styles["workflow-mini__head"]}>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap size={13} /> 24 hours before event
                  </span>
                </div>
                <p className={styles["workflow-mini__sub"]}>
                  Active on Intro call
                </p>
              </div>
              <div className={styles["workflow-mini__node"]}>
                <div className={styles["workflow-mini__head"]}>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare size={13} /> Send SMS to attendee
                  </span>
                  <span className={styles["workflow-mini__sent"]}>
                    <Check size={10} className="inline mr-0.5" />
                    Sent
                  </span>
                </div>
                <p className={styles["workflow-mini__sub"]}>
                  Reminder: Intro call with Lena Brandt is tomorrow at 10:00am.
                </p>
              </div>
            </div>
          </div>
          <div className={styles["bento-card__footer"]}>
            <h3 className={styles["bento-card__title"]}>Workflows</h3>
            <p className={styles["bento-card__desc"]}>
              Reminders and follow-ups go out on their own.
            </p>
          </div>
        </article>

        {/* 5. Embed */}
        <article className={`${styles["bento-card"]} ${styles["bento-card--two-thirds"]}`}>
          <div className={styles["bento-card__stage"]}>
            <div className={styles["embed-mini"]}>
              <pre className={styles["embed-mini__code"]}>
{`import Cal from "@calcom/embed-react";

<Cal calLink="acme/intro"
  config={{ layout: "month_view" }}/>`}
              </pre>
              <div className={styles["embed-mini__preview"]}>
                yourapp.com/book
              </div>
            </div>
          </div>
          <div className={styles["bento-card__footer"]}>
            <h3 className={styles["bento-card__title"]}>Embed</h3>
            <p className={styles["bento-card__desc"]}>
              Drop a booking calendar inside your own product or site.
            </p>
          </div>
        </article>

        {/* 6. Instant meetings */}
        <article className={`${styles["bento-card"]} ${styles["bento-card--third"]}`}>
          <div className={styles["bento-card__stage"]}>
            <div className={styles["instant-mini"]}>
              <img
                src="./images/avatars/avatar-7.jpg"
                alt="Reilly"
                className={styles["instant-mini__avatar"]}
              />
              <p className={styles["instant-mini__title"]}>
                Intro call with Reilly
              </p>
              <p className={styles["instant-mini__sub"]}>Opens at 8:55am</p>
              <span className={styles["instant-mini__btn"]}>Join</span>
            </div>
          </div>
          <div className={styles["bento-card__footer"]}>
            <h3 className={styles["bento-card__title"]}>Cal Video</h3>
            <p className={styles["bento-card__desc"]}>
              Instant video rooms built right into every booking.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
