import type { ReactNode } from "react";
import styles from "./IntegrationsGrid.module.scss";

function BrandIcon({ id }: { id: string }): ReactNode {
  switch (id) {
    case "gcal":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h10l5-5V6a3 3 0 0 0-3-3Z" fill="#4285F4" />
          <path d="M18 3h-3v4h6V6a3 3 0 0 0-3-3Z" fill="#1967D2" />
          <path d="M21 7h-4v9h4V7Z" fill="#34A853" />
          <path d="M16 21l5-5h-5v5Z" fill="#EA4335" />
          <path d="M7 21h9v-4H7v4Z" fill="#FBBC04" />
          <rect x="6.5" y="6.5" width="11" height="11" rx="1" fill="#fff" />
          <text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="800" fill="#1967D2">
            31
          </text>
        </svg>
      );
    case "outlook":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="9" y="3" width="12" height="16" rx="2" fill="#0A84FF" />
          <path d="M9 9l6 4 6-4v8a2 2 0 0 1-2 2H9V9Z" fill="#0364B8" />
          <rect x="3" y="6.5" width="11" height="11" rx="2" fill="#0078D4" />
          <text x="8.5" y="15" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
            O
          </text>
        </svg>
      );
    case "ical":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="2.5" width="18" height="19" rx="4" fill="#fff" />
          <path d="M3 6.5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.5H3V6.5Z" fill="#EF4444" />
          <text x="12" y="7.5" textAnchor="middle" fontSize="4.5" fontWeight="800" fill="#fff">
            JUL
          </text>
          <text x="12" y="18.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#18181b">
            17
          </text>
        </svg>
      );
    case "zoom":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#2D8CFF" />
          <rect x="6" y="8.8" width="8.2" height="6.4" rx="1.6" fill="#fff" />
          <path d="M14.8 10.6 18.2 8.6v6.8l-3.4-2v-2.8Z" fill="#fff" />
        </svg>
      );
    case "meet":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H13v4H8v4H4V8.5Z" fill="#00832D" />
          <path d="M4 14h4v4H6.5A2.5 2.5 0 0 1 4 15.5V14Z" fill="#0066DA" />
          <path d="M8 14h5v4H8v-4Z" fill="#2684FC" />
          <path d="M13 6h2.5A2.5 2.5 0 0 1 18 8.5V10l-5 2V6Z" fill="#FFBA00" />
          <path d="M13 12l5-2v5.5A2.5 2.5 0 0 1 15.5 18H13v-6Z" fill="#00AC47" />
          <path d="M18 9.8 21.5 7v10L18 14.2V9.8Z" fill="#00AC47" />
        </svg>
      );
    case "salesforce":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M7.4 18.2h9.5a3.7 3.7 0 0 0 .4-7.4 4.7 4.7 0 0 0-8.9-1.6 3.9 3.9 0 0 0-4.8 4.2 4.1 4.1 0 0 0 3.8 4.8Z"
            fill="#00A1E0"
          />
        </svg>
      );
    case "hubspot":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12.5" cy="12.5" r="3.6" fill="none" stroke="#FF7A59" strokeWidth="2.3" />
          <line x1="15.2" y1="9.8" x2="17.8" y2="7.2" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" />
          <circle cx="18.2" cy="6.8" r="1.9" fill="#FF7A59" />
          <line x1="9" y1="12.5" x2="5.8" y2="12.5" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" />
          <circle cx="5.2" cy="12.5" r="1.7" fill="#FF7A59" />
          <line x1="12.5" y1="16" x2="12.5" y2="19" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12.5" cy="19.5" r="1.7" fill="#FF7A59" />
        </svg>
      );
    case "slack":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="9.2" width="6.5" height="2.6" rx="1.3" fill="#36C5F0" />
          <circle cx="8.7" cy="6.7" r="1.3" fill="#36C5F0" />
          <rect x="12.2" y="3.5" width="2.6" height="6.5" rx="1.3" fill="#2EB67D" />
          <circle cx="17.3" cy="8.7" r="1.3" fill="#2EB67D" />
          <rect x="14" y="12.2" width="6.5" height="2.6" rx="1.3" fill="#ECB22E" />
          <circle cx="15.3" cy="17.3" r="1.3" fill="#ECB22E" />
          <rect x="9.2" y="14" width="2.6" height="6.5" rx="1.3" fill="#E01E5A" />
          <circle cx="6.7" cy="15.3" r="1.3" fill="#E01E5A" />
        </svg>
      );
    case "stripe":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="#635BFF" />
          <text x="12" y="16.5" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fff">
            S
          </text>
        </svg>
      );
    case "zapier":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6 6 18"
            stroke="#FF4F00"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#1b1b1b" />
        </svg>
      );
    case "framer":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="#fff" />
          <path d="M7.5 6.5h9v3.8h-4.5l-4.5-3.8Zm0 3.8h4.5l4.5 3.8h-9v-3.8Zm0 3.8H12v3.8l-4.5-3.8Z" fill="#111" />
        </svg>
      );
    case "elevenlabs":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="8.5" y="6" width="2.4" height="12" rx="0.8" fill="#fff" />
          <rect x="13.1" y="6" width="2.4" height="12" rx="0.8" fill="#fff" />
        </svg>
      );
    case "linear":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#5E6AD2" />
          <circle cx="12" cy="12" r="5.5" fill="none" stroke="#fff" strokeWidth="1.6" />
          <path d="M7.5 14.5 14.5 7.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "meta":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6.5 16c-2 0-3.2-1.8-2.4-4 .8-2.3 2.5-4 4.2-4 1.8 0 2.8 1.7 3.7 3.5.9-1.8 1.9-3.5 3.7-3.5 1.7 0 3.4 1.7 4.2 4 .8 2.2-.4 4-2.4 4-1.6 0-2.8-1.4-4-3.3-1.2 1.9-2.4 3.3-4 3.3Z"
            fill="none"
            stroke="#0081FB"
            strokeWidth="2.2"
          />
        </svg>
      );
    case "umami":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8" fill="#09090b" stroke="#fff" strokeWidth="1.4" />
          <path d="M4.5 12a7.5 7.5 0 0 1 15 0H4.5Z" fill="#fff" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#25D366" />
          <path
            d="M9.5 8.5c-.3 0-.8.2-1 .6-.3.4-.9 1.1-.9 2.3 0 1.2.9 2.4 1 2.6.2.2 1.8 2.8 4.4 3.8 2.1.8 2.6.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.7-.4l-1.4-.7c-.2-.1-.4-.1-.6.1l-.6.8c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.8-1.4-1.7-1.5-2-.1-.3 0-.4.1-.6l.5-.6c.1-.2.2-.3.1-.5l-.6-1.4c-.1-.3-.4-.4-.7-.4Z"
            fill="#fff"
          />
        </svg>
      );
  }
}

const LEFT_SPOKES = ["gcal", "outlook", "ical", "zoom", "meet"];
const RIGHT_SPOKES = ["salesforce", "hubspot", "slack", "stripe", "zapier", "framer"];

const APPS = [
  {
    id: "gcal",
    name: "Google Calendar",
    desc: "Checks every calendar for conflicts and adds the booking.",
  },
  {
    id: "zoom",
    name: "Zoom Video",
    desc: "Gives each booking its own meeting link.",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    desc: "Logs the meeting on the contact and routes to the owner.",
  },
  {
    id: "hubspot",
    name: "HubSpot CRM",
    desc: "Adds bookings to contacts and deals.",
  },
  {
    id: "slack",
    name: "Slack",
    desc: "Tells the team the moment a meeting is booked.",
  },
  {
    id: "stripe",
    name: "Stripe",
    desc: "Takes payment when the slot is booked.",
  },
  {
    id: "framer",
    name: "Framer",
    desc: "Puts your booking page on a Framer site.",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    desc: "Gives voice agents a realistic AI voice.",
  },
  {
    id: "linear",
    name: "Linear",
    desc: "Sets your status to out of office from your calendar.",
  },
  {
    id: "meta",
    name: "Meta Pixel",
    desc: "Measures bookings from your Meta ad campaigns.",
  },
  {
    id: "umami",
    name: "Umami",
    desc: "Counts visits to your booking page, privately.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    desc: "Meets your guests on a WhatsApp chat or video call.",
  },
];

export default function IntegrationsGrid() {
  return (
    <section id="integrations" className={styles.integrations}>
      <span className={styles.integrations__badge}>App store</span>
      <h2 className={styles.integrations__title}>
        All your key tools in sync with your meetings.
      </h2>
      <p className={styles.integrations__subtitle}>
        Connects to Slack, Salesforce, and 100+ more. Bookings show up where
        your team already works.
      </p>

      <div className={styles.integrations__actions}>
        <a href="#cta" className={styles["integrations__btn-primary"]}>
          Get started ›
        </a>
        <a href="#integrations" className={styles["integrations__btn-secondary"]}>
          Explore apps ›
        </a>
      </div>

      <div className={styles.integrations__card}>
        <div className={styles.integrations__hub}>
          <svg
            className={styles["integrations__hub-lines"]}
            viewBox="0 0 672 320"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Left 5 spokes to center Cal */}
            <path d="M 46 28 C 175 28, 200 155, 290 155" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 46 92 C 165 92, 200 155, 290 155" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 46 156 L 290 156" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 46 220 C 165 220, 200 157, 290 157" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 46 284 C 175 284, 200 158, 290 158" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />

            {/* Center Cal to right 6 spokes */}
            <path d="M 382 154 C 470 154, 495 24, 626 24" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 382 155 C 470 155, 500 76, 626 76" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 382 156 C 475 156, 510 130, 626 130" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 382 157 C 475 157, 510 184, 626 184" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 382 158 C 470 158, 500 238, 626 238" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
            <path d="M 382 159 C 470 159, 495 292, 626 292" fill="none" stroke="#2f2f2f" strokeWidth="1.5" />
          </svg>

          <div
            className={`${styles["integrations__spoke-col"]} ${styles["integrations__spoke-col--left"]} relative z-10`}
          >
            {LEFT_SPOKES.map((id) => (
              <div key={id} className={styles["integrations__spoke-node"]}>
                <BrandIcon id={id} />
              </div>
            ))}
          </div>

          <div className={`${styles["integrations__center-cal"]} relative z-10`}>
            Cal
          </div>

          <div
            className={`${styles["integrations__spoke-col"]} ${styles["integrations__spoke-col--right"]} relative z-10`}
          >
            {RIGHT_SPOKES.map((id) => (
              <div key={id} className={styles["integrations__spoke-node"]}>
                <BrandIcon id={id} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.integrations__grid}>
          {APPS.map((app) => (
            <div key={app.name} className={styles["app-row"]}>
              <div className={styles["app-row__icon"]}>
                <BrandIcon id={app.id} />
              </div>
              <div>
                <h3 className={styles["app-row__name"]}>{app.name}</h3>
                <p className={styles["app-row__desc"]}>{app.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
