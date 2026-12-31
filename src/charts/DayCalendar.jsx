import { useState } from "react";
import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";
import { useRevers } from "../core/provider.jsx";
import { Readout } from "./Readout.jsx";

// A day with how much there is, from 0 to 1. `null` is a day without anything to expect.
// CalendarDay :: {
//   -- For example "2026-12-31".
//   day :: String,
//   share :: Number | Null,
//   -- What it says when you point at it.
//   text :: String
// }

// DayCalendarProps :: {
//   ...BaseProps,
//   -- What it shows, for screen readers.
//   label :: String,
//   -- In any order; a day that is left out stays empty.
//   days :: [CalendarDay],
//   -- The first and the last day it shows.
//   from :: String,
//   to :: String,
//   -- The words at the two ends of the colours. Left out: no legend.
//   scale :: [String, String] | Undefined,
//   onSelect :: (String -> ()) | Undefined
// }

const DAY_MS = 86_400_000;

// startOf :: String -> Number
const startOf = day => Date.parse(`${day}T00:00:00Z`);

// dayOf :: Number -> String
const dayOf = at => new Date(at).toISOString().slice(0, 10);

// Monday is 0.
// weekdayOf :: Number -> Number
const weekdayOf = at => (new Date(at).getUTCDay() + 6) % 7;

// Five steps are easier to tell apart than a slide.
// stepOf :: Number | Null -> String
const stepOf = share => (share === null ? "is-none" : share <= 0 ? "is-step-0" : share >= 0.995 ? "is-step-4" : share < 0.34 ? "is-step-1" : share < 0.67 ? "is-step-2" : "is-step-3");

// A stretch of days: a year, or half of one when it is narrow.
// CalendarBlock :: {
//   key :: String,
//   title :: String,
//   from :: Number,
//   to :: Number
// }

// The blocks between two days, the last one first.
// blocksOf :: (Number, Number, Boolean) -> [CalendarBlock]
const blocksOf = (from, to, narrow) => {
  // found :: [CalendarBlock]
  const found = [];
  const months = narrow ? 6 : 12;
  for (let year = new Date(to).getUTCFullYear(); year >= new Date(from).getUTCFullYear(); year -= 1) {
    for (let month = 12 - months; month >= 0; month -= months) {
      const start = Date.UTC(year, month, 1);
      const end = Date.UTC(year, month + months, 1) - DAY_MS;
      if (start <= to && end >= from) found.push({ key: `${year}-${month}`, title: String(year), from: start, to: end });
    }
  }
  return found;
};

const GAP = 3;

// How much there is of every day, as far back as you want: a square per day, a row per weekday,
// a block per year. The arrow keys move over the days, Enter opens one.
// DayCalendar :: DayCalendarProps -> ReactElement
export const DayCalendar = ({ label, days, from, to, scale, onSelect, className, id, style }) => {
  const { locale } = useRevers();
  const [ref, width] = useWidth(900);
  const [active, setActive] = useState(null);
  const [first, last] = [startOf(from), startOf(to)];
  const narrow = width < 640;
  const known = new Map(days.map(d => [d.day, d]));
  const weeks = narrow ? 27 : 54;
  const words = 34;
  const cell = Math.min(22, (width - words) / weeks);
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  const full = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

  // onKeyDown :: KeyboardEvent -> ()
  const onKeyDown = event => {
    const now = active === null ? last : startOf(active);
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (step !== undefined) {
      event.preventDefault();
      setActive(dayOf(Math.max(first, Math.min(last, active === null ? last : now + step * DAY_MS))));
    } else if (event.key === "Escape") setActive(null);
    else if (event.key === "Enter" && active !== null && known.has(active)) onSelect?.(active);
  };
  // dayAt :: Event -> String | Null
  const dayAt = event => (event.target instanceof Element ? event.target.getAttribute("data-day") : null);

  return (
    <figure className={cx("rv-calendar", className)} id={id} style={style}>
      <div
        aria-label={active === null ? label : `${label}: ${full.format(new Date(startOf(active)))}, ${known.get(active)?.text ?? ""}`}
        className={cx("rv-calendar-frame", onSelect && "is-clickable")}
        onBlur={() => setActive(null)}
        onClick={e => { const day = dayAt(e); if (day !== null && known.has(day)) onSelect?.(day); }}
        onKeyDown={onKeyDown}
        onPointerLeave={() => setActive(null)}
        onPointerMove={e => setActive(dayAt(e))}
        ref={ref}
        role="application"
        tabIndex={0}
      >
        {blocksOf(first, last, narrow).map(b => {
          const lead = weekdayOf(b.from);
          const count = Math.round((b.to - b.from) / DAY_MS) + 1;
          // place :: Number -> { x :: Number, y :: Number }
          const place = i => ({ x: words + Math.floor((i + lead) / 7) * cell, y: 22 + ((i + lead) % 7) * cell });
          const starts = Array.from({ length: narrow ? 6 : 12 }, (_, m) => Date.UTC(new Date(b.from).getUTCFullYear(), new Date(b.from).getUTCMonth() + m, 1));
          const chosen = active === null ? NaN : startOf(active);
          const spot = chosen >= b.from && chosen <= b.to ? place(Math.round((chosen - b.from) / DAY_MS)) : null;
          return (
            <div className="rv-calendar-block" key={b.key}>
              <strong>{b.title}</strong>
              <svg aria-hidden height={22 + cell * 7} width={width}>
                {starts.map(at => <text key={at} x={place(Math.round((at - b.from) / DAY_MS) + (weekdayOf(at) === 0 ? 0 : 7 - weekdayOf(at))).x} y={13}>{month.format(new Date(at))}</text>)}
                {[0, 2, 4].map(d => <text key={d} x={0} y={22 + d * cell + cell / 2 + 4}>{weekday.format(new Date(Date.UTC(2024, 0, 1 + d)))}</text>)}
                {Array.from({ length: count }, (_, i) => {
                  const at = b.from + i * DAY_MS;
                  if (at < first || at > last) return null;
                  const day = dayOf(at);
                  const share = known.get(day)?.share ?? null;
                  return <rect className={cx(stepOf(share), day === active && "is-active")} data-day={day} height={cell - GAP} key={day} rx={2.5} width={cell - GAP} {...place(i)} />;
                })}
              </svg>
              {spot === null || active === null ? null : (
                <div className="rv-calendar-tip" style={{ top: spot.y + 14 }}>
                  <Readout from={spot.x} to={spot.x + cell} width={width}><div>{full.format(new Date(startOf(active)))}</div><div>{known.get(active)?.text ?? "–"}</div></Readout>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {scale === undefined ? null : <figcaption aria-hidden>{scale[0]}{[0, 1, 2, 3, 4].map(n => <i className={`is-step-${n}`} key={n} />)}{scale[1]}</figcaption>}
    </figure>
  );
};
