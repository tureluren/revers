import { scaleOf } from "./gaugeScale.js";
import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// InstrumentPanelProps :: {
//   ...BaseProps,
//   -- What it measures, for screen readers.
//   label :: String,
//   -- `Gauge`s.
//   children :: Node
// }

// The dashboard of a boat: dials side by side in one plate, in the colour of a `Ship`.
// InstrumentPanel :: InstrumentPanelProps -> ReactElement
export const InstrumentPanel = ({ label, children, className, id, style }) => (
  <div aria-label={label} className={cx("rv-instruments", className)} id={id} role="group" style={style}>{children}</div>
);

// GaugeProps :: {
//   ...BaseProps,
//   label :: String,
//   -- `null` has not been measured: a dial without a needle.
//   value :: Number | Null,
//   -- How the number is written, for example "54 °C". What follows the number goes below it, small.
//   text :: String | Undefined,
//   min :: Number | Undefined,
//   max :: Number,
//   -- From here on it is orange.
//   warningFrom :: Number | Undefined,
//   -- From here on it is red.
//   dangerFrom :: Number | Undefined,
//   -- Small, below the label.
//   note :: Node | Undefined
// }

// Only a value that needs attention has a colour.
// intentOf :: (Number | Null, Number | Undefined, Number | Undefined) -> Intent
const intentOf = (value, warningFrom, dangerFrom) => {
  if (value !== null && dangerFrom !== undefined && value >= dangerFrom) return "negative";
  return value !== null && warningFrom !== undefined && value >= warningFrom ? "warning" : "neutral";
};

// A point on the scale of 270 degrees, around (60, 60).
// pointAt :: (Number, Number) -> { x :: Number, y :: Number }
const pointAt = (part, radius) => {
  const angle = (part * 270 - 135) * Math.PI / 180;
  return { x: 60 + radius * Math.sin(angle), y: 60 - radius * Math.cos(angle) };
};

// arcOf :: (Number, Number, Number) -> String
const arcOf = (from, to, radius) => {
  const [a, b] = [pointAt(from, radius), pointAt(to, radius)];
  return `M${a.x} ${a.y}A${radius} ${radius} 0 ${(to - from) * 270 > 180 ? 1 : 0} 1 ${b.x} ${b.y}`;
};

// "54 °C" is a number and its unit; anything else stays whole.
// wordsOf :: String -> { number :: String, unit :: String }
const wordsOf = text => {
  const found = /^([-−\d.,]+)\s*(\D.*)$/.exec(text);
  return found === null ? { number: text, unit: "" } : { number: found[1], unit: found[2] };
};

// A round dial with a needle, as on the dashboard of a boat, for what is measured all the time.
// Goes in an `InstrumentPanel`. For many values, or little room, use `Meter`.
// Gauge :: GaugeProps -> ReactElement
export const Gauge = ({ label, value, text, min = 0, max, warningFrom, dangerFrom, note, className, id, style }) => {
  const number = useNumber();
  // partOf :: Number -> Number
  const partOf = v => (max <= min ? 0 : Math.min(1, Math.max(0, (v - min) / (max - min))));
  const said = value === null ? "–" : text ?? number(value);
  const words = wordsOf(said);
  const danger = dangerFrom === undefined ? 1 : partOf(dangerFrom);
  const warning = warningFrom === undefined ? danger : Math.min(danger, partOf(warningFrom));
  const scale = scaleOf(min, max);
  const halves = scale.slice(1).map((n, i) => (n + scale[i]) / 2);
  return (
    <figure className={cx("rv-gauge", `is-${intentOf(value, warningFrom, dangerFrom)}`, className)} id={id} style={style}>
      <svg
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={value === null ? undefined : value}
        aria-valuetext={said}
        role="meter"
        viewBox="0 0 120 120"
      >
        <circle className="rv-gauge-face" cx={60} cy={60} r={60} />
        {warning > 0 ? <path className="rv-gauge-zone" d={arcOf(0, warning, 52)} /> : null}
        {warning < danger ? <path className="rv-gauge-zone is-warning" d={arcOf(warning, danger, 52)} /> : null}
        {danger < 1 ? <path className="rv-gauge-zone is-negative" d={arcOf(danger, 1, 52)} /> : null}
        {scale.concat(halves).map((n, i) => {
          const [a, b] = [pointAt(partOf(n), 46), pointAt(partOf(n), i < scale.length ? 41 : 44)];
          return <line className="rv-gauge-mark" key={n} x1={a.x} x2={b.x} y1={a.y} y2={b.y} />;
        })}
        {scale.map(n => {
          const at = pointAt(partOf(n), 33);
          return <text className="rv-gauge-number" dy="0.35em" fontSize={10} key={n} textAnchor="middle" x={at.x} y={at.y}>{number(n)}</text>;
        })}
        {value === null ? null : (
          <g className="rv-gauge-needle" style={{ transform: `rotate(${partOf(value) * 270 - 135}deg)` }}>
            <path d="M60 60V18" />
            <circle cx={60} cy={60} r={7} />
          </g>
        )}
        <text className="rv-gauge-said" fontSize={words.number.length > 5 ? 14 : 19} textAnchor="middle" x={60} y={100}>{words.number}</text>
        {words.unit === "" ? null : <text className="rv-gauge-unit" fontSize={9.5} textAnchor="middle" x={60} y={111}>{words.unit}</text>}
      </svg>
      <figcaption>
        <span>{label}</span>
        {note ? <small>{note}</small> : null}
      </figcaption>
    </figure>
  );
};
