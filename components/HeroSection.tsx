"use client";

import { useEffect, useState } from "react";
import { Bot, Check, Copy, Sparkles, Terminal } from "lucide-react";
import BookingDemoWidget from "./BookingDemoWidget";
import styles from "./HeroSection.module.scss";

const TRUST_COMPANIES = [
  "deel.",
  "▲ Vercel",
  "Retell",
  "PlanetScale",
  "Framer",
  "Raycast",
  "ramp",
  "Rho",
  "storyblok",
  "AngelList",
  "udemy",
  "collective",
];

const CLOCK_TICKS = Array.from({ length: 60 }, (_, i) => i);

function getNextSlotLabel(date: Date): string {
  const totalMinutes = date.getHours() * 60 + date.getMinutes();
  const nextSlot = Math.ceil((totalMinutes + 1) / 30) * 30;
  const h24 = Math.floor(nextSlot / 60) % 24;
  const m = nextSlot % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${m === 0 ? "00" : "30"} ${suffix}`;
}

export default function HeroSection() {
  const [copiedAuth, setCopiedAuth] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyAuth = () => {
    navigator.clipboard?.writeText("https://cal.com/auth.md");
    setCopiedAuth(true);
    setTimeout(() => setCopiedAuth(false), 1600);
  };

  const hours = now ? now.getHours() % 12 : 9;
  const minutes = now ? now.getMinutes() : 19;
  const seconds = now ? now.getSeconds() : 0;

  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = hours * 30 + minutes * 0.5;
  const nextSlotLabel = now ? getNextSlotLabel(now) : "9:30 AM";

  return (
    <section className={styles.hero}>
      <div className={styles.hero__container}>
        <div className={styles.hero__header}>
          <div className={styles.hero__badge}>
            <span className={styles["hero__badge-tag"]}>NEW</span>
            <span className={styles["hero__badge-text"]}>
              #1 Agentic scheduling platform
            </span>
          </div>

          <h1 className={styles.hero__title}>
            <span className={styles["hero__title-line"]}>
              <span>Where</span>
              <span
                className={styles["hero__photo-pill"]}
                style={{ backgroundImage: "url(./images/hero-people.jpg)" }}
                aria-hidden="true"
              />
              <span>people</span>
              <span className={styles["hero__booked-pill"]} aria-hidden="true">
                <span className={styles["hero__booked-top"]}>
                  <span>Intro call</span>
                  <span className={styles["hero__booked-dur"]}>30m</span>
                </span>
                <span className={styles["hero__booked-status"]}>
                  ● {nextSlotLabel}
                </span>
              </span>
            </span>
            <span className={styles["hero__title-line"]}>
              <span>find</span>
              <span
                className={styles["hero__clock-pill"]}
                title={now ? now.toLocaleTimeString() : "BKK"}
              >
                <svg
                  viewBox="0 0 48 48"
                  className={styles["hero__clock-svg"]}
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="24"
                    r="22"
                    fill="#111111"
                    stroke="#2e2e2e"
                    strokeWidth="1.2"
                  />
                  {CLOCK_TICKS.map((tick) => {
                    const isHour = tick % 5 === 0;
                    const angle = tick * 6;
                    return (
                      <line
                        key={tick}
                        x1="24"
                        y1={isHour ? "3.5" : "4.2"}
                        x2="24"
                        y2={isHour ? "7.2" : "6.2"}
                        stroke={isHour ? "#a1a1aa" : "#52525b"}
                        strokeWidth={isHour ? "1.3" : "0.8"}
                        transform={`rotate(${angle} 24 24)`}
                      />
                    );
                  })}
                  {/* Hour hand */}
                  <line
                    x1="24"
                    y1="24"
                    x2="24"
                    y2="13"
                    stroke="#ffffff"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    transform={`rotate(${hourAngle} 24 24)`}
                  />
                  {/* Minute hand */}
                  <line
                    x1="24"
                    y1="24"
                    x2="24"
                    y2="8.5"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    transform={`rotate(${minuteAngle} 24 24)`}
                  />
                  {/* Second hand */}
                  <line
                    x1="24"
                    y1="27.5"
                    x2="24"
                    y2="7"
                    stroke="#f97316"
                    strokeWidth="1"
                    strokeLinecap="round"
                    transform={`rotate(${secondAngle} 24 24)`}
                  />
                  <circle cx="24" cy="24" r="1.8" fill="#f97316" />
                </svg>
                <span className={styles["hero__clock-city"]}>BKK</span>
              </span>
              <span>the time to meet</span>
            </span>
          </h1>

          <p className={styles.hero__subtitle}>
            Making time for millions of people every month.
          </p>

          <div className={styles["hero__cta-row"]}>
            <a
              href="#demo"
              className={`${styles["hero__oauth-btn"]} ${styles["hero__oauth-btn--google"]}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Sign up with Google</span>
            </a>

            <a
              href="#demo"
              className={`${styles["hero__oauth-btn"]} ${styles["hero__oauth-btn--microsoft"]}`}
            >
              <svg width="16" height="16" viewBox="0 0 23 23" aria-hidden="true">
                <path fill="#f35325" d="M1 1h10v10H1z" />
                <path fill="#81bc06" d="M12 1h10v10H12z" />
                <path fill="#05a6f0" d="M1 12h10v10H1z" />
                <path fill="#ffba08" d="M12 12h10v10H12z" />
              </svg>
              <span>Sign up with Microsoft</span>
            </a>
          </div>

          <div className={styles.hero__subnote}>
            <span>
              <strong>Sign up with email.</strong> No credit card required. For
              Agents:
            </span>
            <button
              type="button"
              onClick={handleCopyAuth}
              className={styles["hero__agent-pill"]}
            >
              <span>
                {copiedAuth ? "Copied cal.com/auth.md" : "Read cal.com/auth.md"}
              </span>
              {copiedAuth ? <Check size={11} /> : <Copy size={11} />}
            </button>
          </div>

          <div className={styles["hero__ai-icons"]} aria-label="AI integrations">
            <a
              href="#cal-ai"
              className={styles["hero__ai-icon"]}
              title="Continue with Claude"
            >
              <Sparkles size={16} />
            </a>
            <a
              href="#cal-ai"
              className={styles["hero__ai-icon"]}
              title="Continue with ChatGPT"
            >
              <Bot size={16} />
            </a>
            <a
              href="#cal-ai"
              className={styles["hero__ai-icon"]}
              title="Continue with Grok"
            >
              <Terminal size={16} />
            </a>
          </div>
        </div>

        <div className={styles["hero__widget-wrap"]}>
          <BookingDemoWidget />
        </div>

        <div className={styles.hero__trust}>
          <p className={styles["hero__trust-label"]}>
            The fastest-growing companies use Cal.com for scheduling
          </p>
          <div className={styles["hero__trust-logos"]}>
            {TRUST_COMPANIES.map((company) => (
              <span key={company} className={styles["hero__trust-brand"]}>
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
