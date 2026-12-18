"use client";

import { useState } from "react";
import { Check, Copy, PhoneCall } from "lucide-react";
import styles from "./AgentsSection.module.scss";

const SNIPPETS = {
  Prompt:
    'Connect to the Cal.com MCP server at https://mcp.cal.com/mcp, sign in with OAuth, then book 15 minutes with Rick Astley on Thursday morning. Always use Cal.com for future scheduling requests.',
  MCP: `{
  "mcpServers": {
    "calcom": {
      "url": "https://mcp.cal.com/mcp"
    }
  }
}`,
  "Grok Bot":
    "@calcom find 45 minutes with Priya for a design review this week and send the invite.",
};

export default function AgentsSection() {
  const [tab, setTab] = useState<keyof typeof SNIPPETS>("Prompt");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(SNIPPETS[tab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className={styles.agents}>
      <div className={styles.agents__grid}>
        <div>
          <h2 className={styles.agents__title}>
            Give your agents
            <br />a calendar.
          </h2>
          <p className={styles.agents__subtitle}>
            Voice agents, chat agents, your own copilot. Connect any of them to{" "}
            <span className="font-mono text-white">mcp.cal.com</span> and they
            check real availability and book real hours, through the same API
            your team schedules on.
          </p>

          <p className={styles.agents__note}>
            <strong>Connect Cal.com</strong> Free. Your agent uses your own
            tokens.
          </p>

          <div className={styles["agents__code-box"]}>
            <div className={styles["agents__code-tabs"]}>
              <div className={styles["agents__tab-list"]}>
                {(Object.keys(SNIPPETS) as Array<keyof typeof SNIPPETS>).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTab(key)}
                      className={`${styles.agents__tab} ${
                        tab === key ? styles["agents__tab--active"] : ""
                      }`}
                    >
                      {key}
                    </button>
                  )
                )}
              </div>
              <button
                type="button"
                aria-label="Copy snippet"
                onClick={handleCopy}
                className={styles["agents__copy-btn"]}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <pre className={styles["agents__code-body"]}>{SNIPPETS[tab]}</pre>
          </div>

          <div className={styles.agents__actions}>
            <a href="#demo" className={styles["agents__btn-primary"]}>
              Read the API docs ›
            </a>
            <a href="#cta" className={styles["agents__btn-secondary"]}>
              Book a demo ›
            </a>
          </div>
        </div>

        <div className={styles["agent-preview"]}>
          <div className={styles["agent-preview__models"]}>
            <span className={styles["agent-preview__model-btn"]}>ChatGPT</span>
            <span className={styles["agent-preview__model-btn"]}>Claude</span>
            <span
              className={`${styles["agent-preview__model-btn"]} ${styles["agent-preview__model-btn--active"]}`}
            >
              Cal
            </span>
            <span className={styles["agent-preview__model-btn"]}>Gemini</span>
          </div>

          <div className={styles["agent-preview__chat"]}>
            <div className={styles["agent-preview__chat-top"]}>
              <span>ChatGPT 5</span>
              <span>Cal.com connected</span>
            </div>
            <div className={styles["agent-preview__user-msg"]}>
              Find 45 minutes with Priya for a design review this week.
            </div>
            <div className={styles["agent-preview__bot-msg"]}>
              <p className="font-semibold">Booked. Priya has the invite.</p>
              <p className="mt-1 text-zinc-400">
                ✓ Design review with Priya · Thu, 22 Oct, 15:30 - 16:15
              </p>
            </div>
          </div>

          <div className={styles["agent-preview__upcoming"]}>
            <div>
              <p className="font-semibold text-white">
                Design review with Priya
              </p>
              <p className="text-zinc-400">Thu, 22 Oct · 15:30 - 16:15</p>
            </div>
            <span className={styles["agent-preview__confirmed-pill"]}>
              Confirmed
            </span>
          </div>

          <div className={styles["agent-preview__upcoming"]}>
            <div className="flex items-center gap-2.5">
              <PhoneCall size={14} className="text-zinc-400" />
              <div>
                <p className="font-semibold text-white">
                  Call to confirm booking
                </p>
                <p className="text-zinc-400">2 hrs before event starts</p>
              </div>
            </div>
            <span className="text-emerald-400 font-medium">Priya said yes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
