"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Calendar,
  CheckCircle2,
  Download,
  Filter,
  RotateCw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import styles from "./FeaturesBento.module.scss";

const CASE_STUDY_STEPS = [
  {
    title: "Stop chasing a time over email",
    desc: "Four people, three time zones, eleven emails and still no slot.",
    answer:
      "11 unread threads across Lisbon, London, and San Francisco just to find 30 minutes.",
  },
  {
    title: "Send one link with your free hours",
    desc: "It only shows the times you can actually meet.",
    answer:
      "Intro call is ready: cal.com/acme/intro. It only offers times all four of you are free.",
  },
  {
    title: "Let them pick the time",
    desc: "It lands in everyone's calendar, no reply needed.",
    answer:
      "Yes. Clara picked Thursday at 10:00, and it's in all four calendars.",
  },
];

const AI_PLATFORMS = ["Web app", "Cal Desktop", "Slack", "iMessage"] as const;

const SIDEBAR_ITEMS = [
  { label: "Home" },
  { label: "Links" },
  { label: "Bookings" },
  { label: "Availability" },
  { label: "Teams" },
  { label: "Apps" },
  { label: "Routing" },
  { label: "Workflows" },
  { label: "Insights", isParent: true },
  { label: "Bookings", isSub: true, isActive: true },
  { label: "Routing", isSub: true },
  { label: "Out of office", isSub: true },
  { label: "Router position", isSub: true },
  { label: "Call history", isSub: true },
  { label: "Wrong routing", isSub: true },
  { label: "Help" },
];

const PERFORMANCE_METRICS = [
  { label: "Average ratings", value: "4.4", badge: "0%", period: "from last period" },
  { label: "No-Show (...", value: "2", badge: "↓ -33%", period: "from last period" },
  { label: "No-Show (...", value: "10", badge: "0%", period: "from last period" },
  { label: "CSAT score", value: "89.7", badge: "↓ -5%", period: "from last period" },
];

export default function FeaturesBento() {
  const [activeStep, setActiveStep] = useState(2);
  const [platform, setPlatform] =
    useState<(typeof AI_PLATFORMS)[number]>("Web app");

  return (
    <>
      <section id="features" className={styles.features}>
        <div className={styles.features__split}>
          <div className={styles.features__left}>
            <div>
              <h2 className={styles.features__title}>
                Finding a time took a week of emails. Now it&apos;s one link.
              </h2>

              <div className={styles.features__steps}>
                {CASE_STUDY_STEPS.map((step, idx) => (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`${styles["step-card"]} ${
                      activeStep === idx ? styles["step-card--active"] : ""
                    }`}
                  >
                    <h3 className={styles["step-card__title"]}>{step.title}</h3>
                    {activeStep === idx && (
                      <p className={styles["step-card__desc"]}>{step.desc}</p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <p className={styles.features__stat}>
              <strong>Deel</strong> spends 35% less time scheduling across
              support, sales and ops, and gets back more than 6,000 hours a
              week.
            </p>
          </div>

          <div
            className={styles["visual-card"]}
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(15, 15, 15, 0.08) 0%, rgba(15, 15, 15, 0.78) 100%), url(./images/case-study-bg.jpg)",
            }}
          >
            <div className={styles["visual-card__overlay"]}>
              <div className={styles["visual-card__overlay-top"]}>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={13} />
                  Intro call
                </span>
                <span className={styles["visual-card__question-pill"]}>
                  Did they book the intro call?
                </span>
              </div>

              <div className={styles["visual-card__step-status"]}>
                <CheckCircle2 size={12} />
                <span>Completed 1 step ›</span>
              </div>

              <p className={styles["visual-card__answer"]}>
                {CASE_STUDY_STEPS[activeStep].answer}
              </p>

              <div className={styles["visual-card__event-box"]}>
                <p className={styles["visual-card__event-title"]}>
                  Intro call between Pieter Smit and Clara Voss
                </p>
                <p className={styles["visual-card__event-time"]}>
                  Nov 12, 10:00 AM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cal-ai" className={styles["cal-ai"]}>
        <div className={styles["cal-ai__container"]}>
          <span className={styles["cal-ai__pill"]}>Cal.ai</span>

          <div className={styles["cal-ai__header"]}>
            <h2 className={styles["cal-ai__title"]}>
              One assistant,
              <br />
              wherever you ask.
            </h2>

            <div className={styles["cal-ai__right"]}>
              <p className={styles["cal-ai__subtitle"]}>
                Ask Cal.ai about your bookings in Slack, on your Mac, in the web
                app, by text or by email. It sees the page you have open and
                answers with your own numbers. In the web app, those numbers
                come back as a chart.
              </p>
              <div className={styles["cal-ai__actions"]}>
                <a href="#demo" className={styles["cal-ai__btn-primary"]}>
                  Try Cal.ai ›
                </a>
                <a href="#demo" className={styles["cal-ai__btn-secondary"]}>
                  Get Cal Desktop ›
                </a>
              </div>
            </div>
          </div>

          <div className={styles["cal-ai__tabs"]}>
            {AI_PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`${styles["cal-ai__tab"]} ${
                  platform === p ? styles["cal-ai__tab--active"] : ""
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <p className={styles["cal-ai__caption"]}>
            {platform === "Web app"
              ? "Charts from your bookings, next to the page you have open."
              : `Ask from ${platform}. Tables for now, charts next.`}
          </p>

          <div className={styles["insights-shell"]}>
            <div className={styles["insights-frame"]}>
              <div className={styles["insights-frame__tabs"]}>
                <div className="flex items-center gap-2">
                  <div className={styles["insights-frame__tab"]}>
                    <span className="font-bold text-[10px]">Cal</span>
                    <span>Insights | Cal.com</span>
                    <X size={11} className="text-zinc-500" />
                  </div>
                  <span className="text-zinc-500">+</span>
                </div>
                <div className="hidden sm:flex items-center gap-3 text-zinc-500 text-xs">
                  <span>—</span>
                  <span>□</span>
                  <span>×</span>
                </div>
              </div>

              <div className={styles["insights-frame__topbar"]}>
                <div className={styles["insights-frame__nav-controls"]}>
                  <ArrowLeft size={13} />
                  <ArrowRight size={13} />
                  <RotateCw size={13} />
                </div>
                <span className={styles["insights-frame__url"]}>
                  app.cal.com/insights
                </span>
                <span className="text-[11px] text-zinc-500">{platform}</span>
              </div>

              <div className={styles["insights-frame__body"]}>
                <aside className={styles["insights-frame__sidebar"]}>
                  <div className={styles["insights-frame__user"]}>
                    <img
                      src="./images/avatars/avatar-9.jpg"
                      alt="Lena Brandt"
                      className={styles["insights-frame__user-avatar"]}
                    />
                    <span>Lena Brandt</span>
                  </div>
                  {SIDEBAR_ITEMS.map((item, idx) => (
                    <div
                      key={`${item.label}-${idx}`}
                      className={`${styles["insights-frame__nav-item"]} ${
                        item.isParent
                          ? styles["insights-frame__nav-item--parent"]
                          : ""
                      } ${
                        item.isSub
                          ? styles["insights-frame__nav-item--sub"]
                          : ""
                      } ${
                        item.isActive
                          ? styles["insights-frame__nav-item--active"]
                          : ""
                      }`}
                    >
                      {item.label}
                    </div>
                  ))}
                </aside>

                <div className={styles["insights-frame__main"]}>
                  <h3 className={styles["insights-frame__heading"]}>
                    Insights
                  </h3>
                  <p className={styles["insights-frame__sub"]}>
                    View booking insights across your events
                  </p>

                  <div className={styles["insights-frame__toolbar"]}>
                    <div className={styles["insights-frame__filter-row"]}>
                      <span className={styles["insights-frame__filter-pill"]}>
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-zinc-700 text-[9px] font-bold">
                          N
                        </span>
                        Team: Northwind Sales
                      </span>
                      <span className={styles["insights-frame__filter-pill"]}>
                        <Filter size={11} /> Filter
                      </span>
                      <span className={styles["insights-frame__filter-pill"]}>
                        <Calendar size={11} /> Month to date
                      </span>
                    </div>
                    <span className={styles["insights-frame__filter-pill"]}>
                      <Download size={11} /> Download
                    </span>
                  </div>

                  <div className={styles["insights-frame__panel-card"]}>
                    <h4 className={styles["insights-frame__panel-title"]}>
                      Performance
                    </h4>
                    <div className={styles["insights-frame__metrics"]}>
                      {PERFORMANCE_METRICS.map((m) => (
                        <div
                          key={m.label + m.value}
                          className={styles["insights-frame__metric"]}
                        >
                          <div
                            className={styles["insights-frame__metric-label"]}
                          >
                            {m.label}
                          </div>
                          <div className={styles["insights-frame__metric-val"]}>
                            {m.value}
                          </div>
                          <span
                            className={styles["insights-frame__metric-badge"]}
                          >
                            {m.badge}
                          </span>
                          <p
                            className={styles["insights-frame__metric-period"]}
                          >
                            {m.period}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={styles["insights-frame__panel-card"]}>
                    <h4 className={styles["insights-frame__panel-title"]}>
                      Events
                    </h4>
                    <div className={styles["insights-frame__donut-box"]}>
                      <div className={styles["insights-frame__donut"]}>
                        <span className={styles["insights-frame__donut-num"]}>
                          130
                        </span>
                        <span
                          className={styles["insights-frame__donut-label"]}
                        >
                          Total events
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles["insights-frame__assistant"]}>
                  <div>
                    <div className={styles["insights-frame__assistant-header"]}>
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles size={13} /> Bookings since September
                      </span>
                      <span className="text-zinc-500 text-xs">— ×</span>
                    </div>

                    <div className={styles["insights-frame__trends-card"]}>
                      <p className="text-xs font-semibold text-white">
                        Event trends
                      </p>
                      <div className={styles["insights-frame__trends-pills"]}>
                        <span className={styles["insights-frame__trends-pill"]}>
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          Scheduled
                        </span>
                        <span className={styles["insights-frame__trends-pill"]}>
                          <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                          Completed
                        </span>
                        <span className={styles["insights-frame__trends-pill"]}>
                          <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                          Reschedu...
                        </span>
                      </div>

                      <svg
                        viewBox="0 0 260 110"
                        className="mt-3 w-full"
                        aria-hidden="true"
                      >
                        <line x1="20" y1="20" x2="250" y2="20" stroke="#262626" strokeDasharray="2 3" />
                        <line x1="20" y1="45" x2="250" y2="45" stroke="#262626" strokeDasharray="2 3" />
                        <line x1="20" y1="70" x2="250" y2="70" stroke="#262626" strokeDasharray="2 3" />
                        <line x1="20" y1="92" x2="250" y2="92" stroke="#262626" />
                        {/* White Scheduled line */}
                        <path
                          d="M 22 52 C 45 32, 65 58, 85 45 C 102 32, 112 16, 130 22 C 155 30, 175 55, 200 42 C 220 30, 238 28, 250 35"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.8"
                        />
                        {/* Teal Completed line */}
                        <path
                          d="M 22 58 C 45 40, 65 65, 85 52 C 102 40, 112 25, 130 32 C 155 42, 175 60, 200 48 C 220 38, 238 35, 250 42"
                          fill="none"
                          stroke="#2dd4bf"
                          strokeWidth="1.6"
                        />
                        {/* Red line */}
                        <path
                          d="M 22 88 C 60 88, 95 76, 125 84 C 160 92, 205 88, 250 78"
                          fill="none"
                          stroke="#f87171"
                          strokeWidth="1.5"
                        />
                        <text x="22" y="105" fill="#71717a" fontSize="8">Sep 7</text>
                        <text x="120" y="105" fill="#71717a" fontSize="8">Oct 5</text>
                        <text x="225" y="105" fill="#71717a" fontSize="8">Today</text>
                      </svg>
                    </div>

                    <div className="mt-3 flex items-center gap-3 text-zinc-500">
                      <ThumbsUp size={13} />
                      <ThumbsDown size={13} />
                    </div>
                  </div>

                  <div className={styles["insights-frame__prompt-box"]}>
                    <div className={styles["insights-frame__prompt-top"]}>
                      <span>Current page insights</span>
                      <X size={12} />
                    </div>
                    <div className={styles["insights-frame__prompt-bottom"]}>
                      <span className="text-xs text-zinc-500">
                        Ask anything...
                      </span>
                      <span className={styles["insights-frame__prompt-send"]}>
                        <ArrowUp size={13} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
