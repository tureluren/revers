import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// MeterListProps :: {
//   ...BaseProps,
//   -- What it measures, for screen readers.
//   label :: String,
//   -- `Meter`s.
//   children :: Node
// }

// What is measured all the time, one line each, on one quiet plane. Holds `Meter`s.
// MeterList :: MeterListProps -> ReactElement
export const MeterList = ({ label, children, className, id, style }) => (
  <ul aria-label={label} className={cx("rv-meters", className)} id={id} style={style}>{children}</ul>
);

// MeterProps :: {
//   ...BaseProps,
//   label :: String,
//   -- `null` has not been measured.
//   value :: Number | Null,
//   -- How the number is written, for example "54 °C".
//   text :: String | Undefined,
//   min :: Number | Undefined,
//   max :: Number,
//   -- From here on it is yellow. A notch in the line shows where.
//   warningFrom :: Number | Undefined,
//   -- From here on it is red.
//   dangerFrom :: Number | Undefined,
//   -- Quietly next to the label.
//   note :: Node | Undefined
// }

// Only a value that needs attention has a colour.
// intentOf :: (Number | Null, Number | Undefined, Number | Undefined) -> Intent
const intentOf = (value, warningFrom, dangerFrom) => {
  if (value !== null && dangerFrom !== undefined && value >= dangerFrom) return "negative";
  return value !== null && warningFrom !== undefined && value >= warningFrom ? "warning" : "neutral";
};

// A value between its lowest and its highest, such as a temperature. For how far something is, use `Progress`.
// Meter :: MeterProps -> ReactElement
export const Meter = ({ label, value, text, min = 0, max, warningFrom, dangerFrom, note, className, id, style }) => {
  const number = useNumber();
  // partOf :: Number -> Number
  const partOf = v => (max <= min ? 0 : Math.min(1, Math.max(0, (v - min) / (max - min))));
  const said = value === null ? "–" : text ?? number(value);
  return (
    <li className={cx("rv-meter", `is-${intentOf(value, warningFrom, dangerFrom)}`, className)} id={id} style={style}>
      <div className="rv-meter-words">
        <span>{label}</span>
        {note ? <small>{note}</small> : null}
        <strong>{said}</strong>
      </div>
      <div
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={value === null ? undefined : value}
        aria-valuetext={said}
        className="rv-meter-line"
        role="meter"
      >
        {value === null ? null : <span style={{ width: partOf(value) * 100 + "%" }} />}
        {[warningFrom, dangerFrom].map((from, i) => (from === undefined ? null : <i key={i} style={{ left: partOf(from) * 100 + "%" }} />))}
      </div>
    </li>
  );
};
