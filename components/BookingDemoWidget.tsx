"use client";

import { useMemo, useState } from "react";
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Video,
} from "lucide-react";
import styles from "./BookingDemoWidget.module.scss";

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS_EN = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const TIMEZONES = [
  "Europe/London",
  "Asia/Ho_Chi_Minh",
  "America/New_York",
  "America/Los_Angeles",
  "Asia/Tokyo",
];

const DURATIONS = [15, 30, 45, 60];

const SLOTS_24H = ["09:00", "09:15", "09:30", "10:00", "10:15", "14:00", "15:30"];

function formatSlot(slot24: string, use12h: boolean): string {
  if (!use12h) return slot24;
  const [hStr, mStr] = slot24.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr}${suffix}`;
}

export default function BookingDemoWidget() {
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // December 2026
  const [selectedDay, setSelectedDay] = useState<number>(19);
  const [duration, setDuration] = useState<number>(15);
  const [use12h, setUse12h] = useState<boolean>(true);
  const [timezone, setTimezone] = useState<string>(TIMEZONES[0]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<number | null> = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [viewYear, viewMonth]);

  const isDayAvailable = (day: number) => {
    const dayOfWeek = new Date(viewYear, viewMonth, day).getDay();
    return dayOfWeek !== 0 && dayOfWeek !== 6;
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
    setSelectedSlot(null);
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
    setSelectedSlot(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;
    setConfirmed(true);
  };

  const resetDemo = () => {
    setConfirmed(false);
    setSelectedSlot(null);
    setGuestName("");
    setGuestEmail("");
  };

  return (
    <div id="demo" className={styles["booking-widget"]}>
      <div className={styles["booking-widget__macos-bar"]}>
        <div className={styles["booking-widget__macos-left"]}>
          <span className={styles["booking-widget__macos-app"]}>Safari</span>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Window</span>
          <span>Help</span>
        </div>
        <div className={styles["booking-widget__macos-right"]}>
          <span>Design review in 5m</span>
          <span>Mon 2 Nov 9:55</span>
        </div>
      </div>

      <div className={styles["booking-widget__topbar"]}>
        <div className={styles["booking-widget__dots"]}>
          <span
            className={`${styles["booking-widget__dot"]} ${styles["booking-widget__dot--red"]}`}
          />
          <span
            className={`${styles["booking-widget__dot"]} ${styles["booking-widget__dot--yellow"]}`}
          />
          <span
            className={`${styles["booking-widget__dot"]} ${styles["booking-widget__dot--green"]}`}
          />
        </div>
        <div className={styles["booking-widget__url-bar"]}>
          cal.com/rick/{duration}m
        </div>
        <span className={styles["booking-widget__live-badge"]}>● Interactive</span>
      </div>

      {confirmed ? (
        <div className={styles["booking-widget__confirmed"]}>
          <div className={styles["booking-widget__confirmed-icon"]}>
            <CheckCircle2 size={24} />
          </div>
          <h3 className={styles["booking-widget__confirmed-title"]}>
            This meeting is scheduled
          </h3>
          <p className={styles["booking-widget__confirmed-desc"]}>
            We sent an email to <strong>{guestEmail}</strong> with a calendar
            invitation for <strong>Get Rickrolled ({duration}m)</strong> at{" "}
            <strong>{selectedSlot ? formatSlot(selectedSlot, use12h) : ""}</strong>{" "}
            on{" "}
            <strong>
              {MONTHS_EN[viewMonth]} {selectedDay}, {viewYear}
            </strong>
            .
          </p>
          <button
            type="button"
            onClick={resetDemo}
            className={styles["booking-widget__reset-btn"]}
          >
            Book another time
          </button>
        </div>
      ) : (
        <div className={styles["booking-widget__grid"]}>
          <div className={styles["booking-widget__host"]}>
            <div className={styles["booking-widget__host-header"]}>
              <img
                src="./images/avatars/avatar-3.jpg"
                alt="Rick Astley"
                className={styles["booking-widget__avatar"]}
              />
              <p className={styles["booking-widget__host-name"]}>Rick Astley</p>
            </div>

            <h3 className={styles["booking-widget__event-title"]}>
              Get Rickrolled
            </h3>
            <p className={styles["booking-widget__event-desc"]}>
              Book me and I will never give you up. Cal will never let you down.
              Cal.com will never run around and desert you.
            </p>

            <div className={styles["booking-widget__meta-list"]}>
              <div className={styles["booking-widget__meta-item"]}>
                <Clock size={16} />
                <div className={styles["booking-widget__durations"]}>
                  {DURATIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setDuration(d);
                        setSelectedSlot(null);
                      }}
                      className={`${styles["booking-widget__duration-btn"]} ${
                        duration === d
                          ? styles["booking-widget__duration-btn--active"]
                          : ""
                      }`}
                    >
                      {d === 60 ? "1h" : `${d}m`}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles["booking-widget__meta-item"]}>
                <Video size={16} />
                <span>Cal Video</span>
              </div>

              <div className={styles["booking-widget__meta-item"]}>
                <Globe size={16} />
                <select
                  aria-label="Timezone"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className={styles["booking-widget__timezone"]}
                >
                  {TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {selectedSlot ? (
            <div className={styles["booking-widget__form-panel"]}>
              <div className={styles["booking-widget__form-topbar"]}>
                <div className={styles["booking-widget__form-summary"]}>
                  <CalendarIcon size={16} />
                  <strong>
                    {MONTHS_EN[viewMonth]} {selectedDay}, {viewYear}
                  </strong>
                  <span>·</span>
                  <strong>{formatSlot(selectedSlot, use12h)}</strong>
                  <span>({duration}m)</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSlot(null)}
                  className={styles["booking-widget__back-btn"]}
                >
                  ← Back
                </button>
              </div>

              <form onSubmit={handleSubmit} className={styles["booking-widget__form"]}>
                <div>
                  <label className={styles["booking-widget__field-label"]}>
                    Your name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Clara Voss"
                    className={styles["booking-widget__input"]}
                  />
                </div>
                <div>
                  <label className={styles["booking-widget__field-label"]}>
                    Email address *
                  </label>
                  <input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="clara@company.com"
                    className={styles["booking-widget__input"]}
                  />
                </div>
                <div className={styles["booking-widget__form-actions"]}>
                  <button
                    type="button"
                    onClick={() => setSelectedSlot(null)}
                    className={styles["booking-widget__btn-cancel"]}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={styles["booking-widget__btn-submit"]}
                  >
                    Confirm
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <>
              <div className={styles["booking-widget__calendar"]}>
                <div className={styles["booking-widget__cal-header"]}>
                  <h4 className={styles["booking-widget__cal-month"]}>
                    {MONTHS_EN[viewMonth]} {viewYear}
                  </h4>
                  <div className={styles["booking-widget__cal-nav"]}>
                    <button
                      type="button"
                      aria-label="Previous month"
                      onClick={handlePrevMonth}
                      className={styles["booking-widget__cal-nav-btn"]}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next month"
                      onClick={handleNextMonth}
                      className={styles["booking-widget__cal-nav-btn"]}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                <div className={styles["booking-widget__weekdays"]}>
                  {WEEKDAYS_EN.map((w) => (
                    <div key={w}>{w}</div>
                  ))}
                </div>

                <div className={styles["booking-widget__days"]}>
                  {calendarCells.map((day, idx) => {
                    if (day === null) {
                      return <div key={`empty-${idx}`} />;
                    }
                    const available = isDayAvailable(day);
                    const isSelected = selectedDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={!available}
                        onClick={() => setSelectedDay(day)}
                        className={`${styles["booking-widget__day"]} ${
                          isSelected
                            ? styles["booking-widget__day--selected"]
                            : !available
                              ? styles["booking-widget__day--disabled"]
                              : ""
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles["booking-widget__slots"]}>
                <div className={styles["booking-widget__slots-header"]}>
                  <span className={styles["booking-widget__slots-date"]}>
                    Thu {selectedDay}
                  </span>
                  <div className={styles["booking-widget__format-toggle"]}>
                    <button
                      type="button"
                      onClick={() => setUse12h(true)}
                      className={`${styles["booking-widget__format-btn"]} ${
                        use12h ? styles["booking-widget__format-btn--active"] : ""
                      }`}
                    >
                      12h
                    </button>
                    <button
                      type="button"
                      onClick={() => setUse12h(false)}
                      className={`${styles["booking-widget__format-btn"]} ${
                        !use12h
                          ? styles["booking-widget__format-btn--active"]
                          : ""
                      }`}
                    >
                      24h
                    </button>
                  </div>
                </div>

                <div className={styles["booking-widget__slots-list"]}>
                  {SLOTS_24H.map((slot, idx) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`${styles["booking-widget__slot-btn"]} ${
                        idx === 0
                          ? styles["booking-widget__slot-btn--featured"]
                          : ""
                      }`}
                    >
                      <span className={styles["booking-widget__slot-dot"]} />
                      <span>{formatSlot(slot, use12h)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
