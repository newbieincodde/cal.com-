"use client";

import { useState } from "react";
import { MapPin, Calendar } from "lucide-react";
import styles from "./EventsAndDiscoverSection.module.scss";

const SERVICES_BY_DAY = {
  Today: [
    {
      name: "ND Skinlab",
      initials: "NS",
      image: "./images/discover-skinlab.jpg",
      rating: "★ 5.0 (18) · Skin & spa",
      loc: "Midtown West, New York",
      desc: "Microneedling treatment to smooth skin texture and enhance your natural glow.",
      slots: ["2:00 PM", "4:15 PM", "6:00 PM"],
    },
    {
      name: "ASMISKIN Studio",
      initials: "AS",
      image: "./images/discover-asmiskin.jpg",
      rating: "★ 5.0 (27) · Massage",
      loc: "New York",
      desc: "Evidence-based, personalized skincare by Assema Missanova, RN & Licensed...",
      slots: ["1:30 PM", "3:00 PM", "5:15 PM"],
    },
  ],
  Tomorrow: [
    {
      name: "ND Skinlab",
      initials: "NS",
      image: "./images/discover-skinlab.jpg",
      rating: "★ 5.0 (18) · Skin & spa",
      loc: "Midtown West, New York",
      desc: "Microneedling treatment to smooth skin texture and enhance your natural glow.",
      slots: ["11:30 AM", "1:00 PM", "5:30 PM"],
    },
    {
      name: "ASMISKIN Studio",
      initials: "AS",
      image: "./images/discover-asmiskin.jpg",
      rating: "★ 5.0 (27) · Massage",
      loc: "New York",
      desc: "Evidence-based, personalized skincare by Assema Missanova, RN & Licensed...",
      slots: ["8:00 AM", "9:45 AM", "11:30 AM"],
    },
  ],
  "This weekend": [
    {
      name: "ND Skinlab",
      initials: "NS",
      image: "./images/discover-skinlab.jpg",
      rating: "★ 5.0 (18) · Skin & spa",
      loc: "Midtown West, New York",
      desc: "Microneedling treatment to smooth skin texture and enhance your natural glow.",
      slots: ["10:00 AM", "12:30 PM", "3:45 PM"],
    },
    {
      name: "ASMISKIN Studio",
      initials: "AS",
      image: "./images/discover-asmiskin.jpg",
      rating: "★ 5.0 (27) · Massage",
      loc: "New York",
      desc: "Evidence-based, personalized skincare by Assema Missanova, RN & Licensed...",
      slots: ["9:00 AM", "11:00 AM", "2:30 PM"],
    },
  ],
};

export default function EventsAndDiscoverSection() {
  const [dayTab, setDayTab] =
    useState<keyof typeof SERVICES_BY_DAY>("Tomorrow");
  const [seatsLeft, setSeatsLeft] = useState(37);
  const [bookedSeat, setBookedSeat] = useState(false);

  const handleBookSeat = () => {
    if (bookedSeat) return;
    setBookedSeat(true);
    setSeatsLeft((s) => s - 1);
  };

  return (
    <>
      <section className={styles.events}>
        <span className={styles.events__pill}>Cal.com Events</span>
        <h2 className={styles.events__title}>
          Hosting more than a meeting? Events takes the whole room.
        </h2>
        <p className={styles.events__subtitle}>
          Write the event as a sentence. Tickets, the guest list and RSVPs run on
          the calendar your team already books through.
        </p>
        <a href="#cta" className={styles.events__btn}>
          Host an event ›
        </a>

        <div className={styles.events__card}>
          <div>
            <p className={styles.events__sentence}>
              I&apos;m hosting <strong>a design meetup</strong> on{" "}
              <strong>Nov 7 at 18:00</strong> until <strong>21:00</strong>{" "}
              <strong>in Bangkok</strong>.
            </p>
            <button type="button" className={styles["events__create-btn"]}>
              Create event · Ctrl ↵
            </button>
            <div className={styles.events__published}>
              <div>
                <p className="font-semibold text-white">
                  Design meetup · Bangkok
                </p>
                <p className="text-zinc-400">Fri, Nov 7 · 18:00</p>
              </div>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-400">
                Published
              </span>
            </div>
          </div>

          <div className={styles["events__preview-card"]}>
            <div className={styles["events__preview-img"]} />
            <div className={styles["events__preview-body"]}>
              <p className="text-xs text-zinc-400">Fri, Nov 7, 18:00</p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Design meetup in Bangkok
              </h3>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex -space-x-2">
                  <img
                    src="./images/avatars/avatar-4.jpg"
                    alt=""
                    className="h-6 w-6 rounded-full border-2 border-[#121212] object-cover"
                  />
                  <img
                    src="./images/avatars/avatar-5.jpg"
                    alt=""
                    className="h-6 w-6 rounded-full border-2 border-[#121212] object-cover"
                  />
                  <img
                    src="./images/avatars/avatar-6.jpg"
                    alt=""
                    className="h-6 w-6 rounded-full border-2 border-[#121212] object-cover"
                  />
                </div>
                <p className="text-xs text-zinc-400">
                  {40 - seatsLeft} going, {seatsLeft} of 40 seats left
                </p>
              </div>
              <button
                type="button"
                onClick={handleBookSeat}
                className={styles["events__book-btn"]}
              >
                {bookedSeat ? "Seat reserved ✓" : "Book a seat"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.discover}>
        <h2 className={styles.discover__title}>
          Open time on your calendar? Discover shows it to people nearby.
        </h2>
        <p className={styles.discover__subtitle}>
          People nearby find local services and events on Discover and book
          them. List yours for free.
        </p>

        <div className={styles.discover__actions}>
          <a href="#cta" className={styles["discover__btn-primary"]}>
            List your service ›
          </a>
          <a href="#demo" className={styles["discover__btn-secondary"]}>
            Explore Discover
          </a>
        </div>

        <div className={styles.discover__frame}>
          <h3 className={styles.discover__heading}>Services near you</h3>
          <div className={styles["discover__search-bar"]}>
            <span>Facial in New York tomorrow morning</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} /> New York
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar size={12} /> Tomorrow morning
            </span>
          </div>

          <div className={styles.discover__tabs}>
            {(
              Object.keys(SERVICES_BY_DAY) as Array<
                keyof typeof SERVICES_BY_DAY
              >
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setDayTab(tab)}
                className={`cursor-pointer bg-transparent border-none p-0 ${
                  dayTab === tab ? styles["discover__tab--active"] : "text-zinc-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className={styles.discover__grid}>
            {SERVICES_BY_DAY[dayTab].map((s) => (
              <article key={s.name} className={styles["service-card"]}>
                <div>
                  <div
                    className={styles["service-card__thumb"]}
                    style={{ backgroundImage: `url(${s.image})` }}
                  >
                    <span className={styles["service-card__avatar"]}>
                      {s.initials}
                    </span>
                  </div>
                  <h4 className={styles["service-card__title"]}>{s.name}</h4>
                  <p className={styles["service-card__meta"]}>{s.rating}</p>
                  <p className={styles["service-card__meta"]}>{s.loc}</p>
                  <p className="mt-2 text-xs text-zinc-400">{s.desc}</p>
                </div>
                <div className={styles["service-card__slots"]}>
                  {s.slots.map((slot) => (
                    <span key={slot} className={styles["service-card__slot"]}>
                      {slot}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <article className={styles["service-card"]}>
              <div className="flex h-36 items-center justify-center rounded-lg border border-dashed border-zinc-700 text-xl text-zinc-400">
                +
              </div>
              <div className="mt-4">
                <h4 className={styles["service-card__title"]}>Your business</h4>
                <p className="mt-1 text-xs text-zinc-400">
                  Your services, your reviews · Your neighborhood
                </p>
                <p className="mt-2 text-xs font-semibold text-orange-400">
                  List it free
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
