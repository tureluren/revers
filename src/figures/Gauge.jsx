import { scaleOf } from "./gaugeScale.js";
import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// GaugeProps :: {
//   ...BaseProps,
//   label :: String,
//   -- `null` has not been measured.
//   value :: Number | Null,
//   -- How the number is written, for example "54 °C".
//   text :: String | Undefined,
//   min :: Number | Undefined,
//   max :: Number,
//   -- From here on it is yellow.
//   warningFrom :: Number | Undefined,
//   -- From here on it is red.
//   dangerFrom :: Number | Undefined,
//   -- Small, below the label.
//   note :: Node | Undefined,
//   -- A round instrument with a scale, as on the dashboard of a boat. Goes in an `InstrumentPanel`.
//   round :: Boolean | Undefined
// }

// Half a circle with a radius of 50, around (60, 60).
const ARC = "M10 60A50 50 0 0 1 110 60";
const EDGE = "M1 60A59 59 0 0 1 119 60";

// The colour that goes with a value; without limits no judgement.
// levelOf :: (Number, Number | Undefined, Number | Undefined) -> Intent
export const levelOf = (value, warningFrom, dangerFrom) => {
  if (dangerFrom !== undefined && value >= dangerFrom) return "negative";
  if (warningFrom !== undefined && value >= warningFrom) return "warning";
  return warningFrom === undefined && dangerFrom === undefined ? "neutral" : "positive";
};

// A point on a round scale of 270 degrees, around (60, 60).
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

const MARKS = Array.from({ length: 31 }, (_, i) => i / 30);

// RoundDialProps :: {
//   -- From 0 to 1, or `null` when it has not been measured.
//   part :: Number | Null,
//   text :: String,
//   -- Where the yellow and the red begin; 1 is nowhere.
//   from :: Number,
//   danger :: Number,
//   numbers :: [{ part :: Number, text :: String }]
// }

// RoundDial :: RoundDialProps -> ReactElement
const RoundDial = ({ part, text, from, danger, numbers }) => (
  <svg viewBox="0 0 120 120">
    <circle className="rv-gauge-rim" cx={60} cy={60} r={57} />
    <circle className="rv-gauge-face" cx={60} cy={60} r={53} />
    {from < danger ? <path className="rv-gauge-part is-warning" d={arcOf(from, danger, 49)} /> : null}
    {danger < 1 ? <path className="rv-gauge-part is-negative" d={arcOf(danger, 1, 49)} /> : null}
    {MARKS.map((m, i) => {
      const [a, b] = [pointAt(m, 46), pointAt(m, i % 5 === 0 ? 40 : 43)];
      return <line className="rv-gauge-mark" key={m} x1={a.x} x2={b.x} y1={a.y} y2={b.y} />;
    })}
    {numbers.map(n => {
      const at = pointAt(n.part, 31);
      return <text className="rv-gauge-number" dominantBaseline="central" fontSize={10} key={n.text} textAnchor="middle" x={at.x} y={at.y}>{n.text}</text>;
    })}
    {part === null ? null : (
      <g className="rv-gauge-needle" style={{ transform: `rotate(${part * 270 - 135}deg)` }}>
        <path d="M58 70 59.2 17h1.6L62 70z" />
        <circle cx={60} cy={60} r={6} />
      </g>
    )}
    <text className="rv-gauge-said" fontSize={text.length > 7 ? 10.5 : 13} textAnchor="middle" x={60} y={101}>{text}</text>
  </svg>
);

// A dial with a needle, for something that is measured all the time. The needle moves along with the value.
// Gauge :: GaugeProps -> ReactElement
export const Gauge = ({ label, value, text, min = 0, max, warningFrom, dangerFrom, note, round, className, id, style }) => {
  const number = useNumber();
  // partOf :: Number -> Number
  const partOf = v => (max <= min ? 0 : Math.min(1, Math.max(0, (v - min) / (max - min))));
  const part = value === null ? 0 : partOf(value);
  const said = value === null ? "–" : text ?? number(value);
  const from = warningFrom === undefined ? 1 : partOf(warningFrom);
  const danger = dangerFrom === undefined ? 1 : partOf(dangerFrom);
  if (round) {
    return (
      <figure className={cx("rv-gauge is-round", value !== null && `is-${levelOf(value, warningFrom, dangerFrom)}`, className)} id={id} style={style}>
        <RoundDial danger={danger} from={from} numbers={scaleOf(min, max).map(n => ({ part: partOf(n), text: number(n) }))} part={value === null ? null : part} text={said} />
        <figcaption>
          <span>{label}</span>
          {note ? <small>{note}</small> : null}
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className={cx("rv-gauge", value !== null && `is-${levelOf(value, warningFrom, dangerFrom)}`, className)} id={id} style={style}>
      <svg aria-hidden viewBox="0 0 120 68">
        {from < danger ? <path className="rv-gauge-part is-warning" d={EDGE} pathLength={100} strokeDasharray={`0 ${from * 100} ${(danger - from) * 100} 100`} /> : null}
        {danger < 1 ? <path className="rv-gauge-part is-negative" d={EDGE} pathLength={100} strokeDasharray={`0 ${danger * 100} ${(1 - danger) * 100} 100`} /> : null}
        <path className="rv-gauge-track" d={ARC} />
        {part > 0 ? <path className="rv-gauge-fill" d={ARC} pathLength={100} strokeDasharray={`${part * 100} 200`} /> : null}
        {value === null ? null : (
          <g className="rv-gauge-needle" style={{ transform: `rotate(${part * 180}deg)` }}>
            <path d="M22 60 60 57v6z" />
            <circle cx={60} cy={60} r={5} />
          </g>
        )}
      </svg>
      <figcaption>
        <strong>{said}</strong>
        <span>{label}</span>
        {note ? <small>{note}</small> : null}
      </figcaption>
    </figure>
  );
};

// InstrumentPanelProps :: {
//   ...BaseProps,
//   -- What it measures, for screen readers.
//   label :: String,
//   -- Round `Gauge`s.
//   children :: Node
// }

// The dashboard of a boat: round instruments side by side in one plate.
// InstrumentPanel :: InstrumentPanelProps -> ReactElement
export const InstrumentPanel = ({ label, children, className, id, style }) => (
  <div aria-label={label} className={cx("rv-instruments", className)} id={id} role="group" style={style}>{children}</div>
);
