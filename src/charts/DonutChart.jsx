import { Legend } from "./Legend.jsx";
import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// ::types ./bars.jsx

// DonutChartProps :: {
//   ...BaseProps,
//   label :: String,
//   -- From the top, clockwise. A part without a colour gets one of its own.
//   parts :: [SharePart],
//   -- In the middle, for example "84 %".
//   text :: String | Undefined,
//   -- Small, below it.
//   note :: String | Undefined,
//   -- Left out: with names and values beside or below the ring.
//   legend :: Boolean | Undefined
// }

// The circumference counts as 100; between two parts stays a gap.
const GAP = 1.2;
// The thinnest part you can still see.
const THIN = 0.8;

// How a whole is divided, as a ring. For a few parts; `ShareBar` compares better below each other.
// DonutChart :: DonutChartProps -> ReactElement
export const DonutChart = ({ label, parts, text, note, legend = true, className, id, style }) => {
  const number = useNumber();
  const shown = parts.filter(p => p.value > 0);
  const total = shown.reduce((t, p) => t + p.value, 0);
  // say :: SharePart -> String
  const say = p => p.text ?? number(p.value / total, { percent: true });
  // colorOf :: SharePart -> String
  const colorOf = p => p.color ?? `var(--rv-share-${(parts.indexOf(p) % 8) + 1})`;
  const gap = shown.length > 1 ? GAP : 0;
  const arcs = shown.map((p, i) => ({
    part: p,
    from: shown.slice(0, i).reduce((t, o) => t + o.value, 0) / total * 100,
    length: Math.max(THIN, p.value / total * 100 - gap)
  }));
  const said = shown.map(p => `${p.label} ${say(p)}`).join(", ");
  return (
    <figure className={cx("rv-donut", className)} id={id} style={style}>
      <div className="rv-donut-ring">
        <svg aria-label={said === "" ? label : `${label}: ${said}`} role="img" viewBox="0 0 120 120">
          {shown.length === 0 ? <circle cx={60} cy={60} r={50} stroke="var(--rv-track)" /> : null}
          {arcs.map(({ part, from, length }) => (
            <circle cx={60} cy={60} key={part.label} pathLength={100} r={50} stroke={colorOf(part)} strokeDasharray={`${length} ${100 - length}`} strokeDashoffset={-from} transform="rotate(-90 60 60)">
              <title>{`${part.label} ${say(part)}`}</title>
            </circle>
          ))}
        </svg>
        {text === undefined && note === undefined ? null : (
          <div className="rv-donut-middle">
            {text === undefined ? null : <strong>{text}</strong>}
            {note === undefined ? null : <span>{note}</span>}
          </div>
        )}
      </div>
      {legend && shown.length > 0 ? <Legend items={shown.map(p => ({ label: `${p.label} ${say(p)}`, color: colorOf(p) }))} /> : null}
    </figure>
  );
};
