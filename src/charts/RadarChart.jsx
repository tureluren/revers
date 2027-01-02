import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";
import { Legend } from "./Legend.jsx";

// RadarAxis :: {
//   id :: String,
//   label :: String
// }

// RadarSeries :: {
//   label :: String,
//   -- A value per axis, by its `id`; `null` is not known.
//   values :: Object String (Number | Null),
//   side :: Side
// }

// RadarChartProps :: {
//   ...BaseProps,
//   -- What the chart shows, for screen readers.
//   label :: String,
//   -- At least three.
//   axes :: [RadarAxis],
//   series :: [RadarSeries],
//   -- The value in the middle and at the edge.
//   low :: Number | Undefined,
//   high :: Number | Undefined,
//   format :: (Number -> String) | Undefined
// }

const WIDTH = 440;
const HEIGHT = 340;
const RADIUS = 112;
const RINGS = [0.25, 0.5, 0.75, 1];

// The profile of two parties on the same axes. An axis that is not known for a party has no point.
// RadarChart :: RadarChartProps -> ReactElement
export const RadarChart = ({ label, axes, series, low = 0, high = 100, format, className, id, style }) => {
  const number = useNumber();
  const say = format ?? (x => number(x));
  // place :: (Number, Number) -> [Number, Number]
  const place = (i, share) => {
    const angle = (2 * Math.PI * i) / axes.length - Math.PI / 2;
    return [WIDTH / 2 + RADIUS * share * Math.cos(angle), HEIGHT / 2 + RADIUS * share * Math.sin(angle)];
  };
  // outline :: [[Number, Number]] -> String
  const outline = places => places.map(p => p.map(n => n.toFixed(1)).join(",")).join(" ");
  // textOf :: (RadarSeries, RadarAxis) -> String
  const textOf = (s, axis) => {
    const value = s.values[axis.id];
    return value === null || value === undefined ? "–" : say(value);
  };
  return (
    <figure className={cx("rv-radar", className)} id={id} style={style}>
      <svg aria-hidden viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {RINGS.map(r => <polygon className="rv-radar-ring" key={r} points={outline(axes.map((_, i) => place(i, r)))} />)}
        {axes.map((a, i) => {
          const [x, y] = place(i, 1);
          return <line className="rv-gridline" key={a.id} x1={WIDTH / 2} x2={x} y1={HEIGHT / 2} y2={y} />;
        })}
        {series.map(s => {
          const places = axes.flatMap((a, i) => {
            const value = s.values[a.id];
            return value === null || value === undefined ? [] : [place(i, Math.min(1, Math.max(0, (value - low) / (high - low || 1))))];
          });
          return (
            <g className={cx("rv-radar-area", `is-${s.side}`)} key={s.label}>
              {places.length > 2 ? <polygon points={outline(places)} /> : null}
              {places.map(([x, y], i) => <circle cx={x} cy={y} key={i} r={4} />)}
            </g>
          );
        })}
        {axes.map((a, i) => {
          const [x, y] = place(i, 1.16);
          const anchor = Math.abs(x - WIDTH / 2) < 8 ? "middle" : x > WIDTH / 2 ? "start" : "end";
          const top = y < HEIGHT / 2 - 60 && anchor === "middle" ? y - 18 : y - 4;
          return (
            <g key={a.id}>
              <text textAnchor={anchor} x={x} y={top}>{a.label}</text>
              <text className="rv-radar-values" textAnchor={anchor} x={x} y={top + 19}>{series.map((s, n) => <tspan className={`is-${s.side}`} dx={n === 0 ? 0 : 8} key={s.label}>{textOf(s, a)}</tspan>)}</text>
            </g>
          );
        })}
      </svg>
      <table aria-label={label} className="rv-sr">
        <thead><tr><td />{series.map(s => <th key={s.label} scope="col">{s.label}</th>)}</tr></thead>
        <tbody>{axes.map(a => <tr key={a.id}><th scope="row">{a.label}</th>{series.map(s => <td key={s.label}>{textOf(s, a)}</td>)}</tr>)}</tbody>
      </table>
      <Legend items={series.map(s => ({ label: s.label, color: `var(--rv-${s.side})` }))} />
    </figure>
  );
};
