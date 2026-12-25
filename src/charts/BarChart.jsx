import { useState } from "react";
import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";
import { useNumber } from "../core/provider.jsx";
import { Legend } from "./Legend.jsx";
import { Readout } from "./Readout.jsx";
import { extent, niceDomain, scale, ticksOf } from "./scale.js";

// BarSeries :: {
//   id :: String,
//   label :: String,
//   -- One for every category; `null` has no bar.
//   values :: [Number | Null],
//   -- Left out: yellow, pink and further.
//   color :: String | Undefined
// }

// BarChartProps :: {
//   ...BaseProps,
//   label :: String,
//   categories :: [String],
//   series :: [BarSeries],
//   -- On top of each other instead of next to each other.
//   stacked :: Boolean | Undefined,
//   -- With one series: green above zero and red below.
//   signed :: Boolean | Undefined,
//   height :: Number | Undefined,
//   formatY :: (Number -> String) | Undefined,
//   legend :: Boolean | Undefined,
//   -- A press on a category, with its place in the list.
//   onSelect :: (Number -> ()) | Undefined
// }

// sum :: [Number | Null] -> Number
const sum = values => values.reduce((total, v) => total + (v ?? 0), 0);

// Compares amounts. Every category can have the focus and be pressed.
// BarChart :: BarChartProps -> ReactElement
export const BarChart = ({ label, categories, series, stacked, signed, height = 280, formatY, legend, onSelect, className, id, style }) => {
  const number = useNumber();
  const [ref, width] = useWidth(640);
  const [active, setActive] = useState(null);
  const say = formatY ?? (y => number(y));
  const values = stacked ? categories.map((_, c) => sum(series.map(s => s.values[c] ?? null))) : series.flatMap(s => s.values);
  const [low, high] = extent(values.concat(0));
  const domain = niceDomain([Math.min(0, low), Math.max(0, high)], 5);
  const ticks = ticksOf(domain, Math.max(2, Math.round(height / 64)));
  const right = Math.max(...ticks.map(t => say(t).length)) * 9 + 22;
  const inner = Math.max(40, width - right);
  const bottom = height - 32;
  const toY = scale(domain, [bottom, 12]);
  const slot = inner / Math.max(1, categories.length);
  const thick = Math.min(56, slot * 0.78);
  const every = Math.max(1, Math.ceil((Math.max(...categories.map(c => c.length), 1) * 9 + 10) / slot));
  // colorOf :: (BarSeries, Number, Number) -> String
  const colorOf = (s, i, value) => (signed ? (value < 0 ? "var(--rv-loss)" : "var(--rv-gain)") : s.color ?? `var(--rv-series-${(i % 8) + 1})`);

  return (
    <figure className={cx("rv-chart", className)} id={id} style={style}>
      <div className="rv-chart-frame" ref={ref}>
        <svg aria-label={label} height={height} onPointerLeave={() => setActive(null)} role="group" width={width}>
          {ticks.map(t => (
            <g aria-hidden key={t}>
              <line className={t === 0 ? "rv-zeroline" : "rv-gridline"} x1={0} x2={inner} y1={toY(t)} y2={toY(t)} />
              <text x={inner + 12} y={toY(t) + 5}>{say(t)}</text>
            </g>
          ))}
          {categories.map((category, c) => {
            const start = slot * c + (slot - thick) / 2;
            const one = thick / (stacked ? 1 : Math.max(1, series.length));
            let base = 0;
            const said = `${category}: ${series.map(s => `${s.label} ${s.values[c] === null ? "–" : say(s.values[c] ?? 0)}`).join(", ")}`;
            return (
              <g
                aria-label={said}
                className={cx("rv-bar-group", active !== null && active !== c && "is-faded", onSelect && "is-clickable")}
                key={category + c}
                onBlur={() => setActive(null)}
                onClick={() => onSelect?.(c)}
                onFocus={() => setActive(c)}
                onKeyDown={e => (e.key === "Enter" ? onSelect?.(c) : undefined)}
                onPointerEnter={() => setActive(c)}
                role={onSelect ? "button" : "img"}
                tabIndex={onSelect ? 0 : undefined}
              >
                <rect fill="transparent" height={bottom} width={slot} x={slot * c} y={0} />
                {series.map((s, i) => {
                  const value = s.values[c];
                  if (value === null || value === undefined) return null;
                  const from = stacked ? base : 0;
                  base = from + value;
                  const y = Math.min(toY(from), toY(from + value));
                  return <rect height={Math.max(1, Math.abs(toY(from + value) - toY(from)))} key={s.id} rx={stacked ? 0 : Math.min(5, one / 4)} style={{ fill: colorOf(s, i, value) }} width={Math.max(1, one - (stacked ? 0 : 2))} x={start + (stacked ? 0 : one * i)} y={y} />;
                })}
                {c % every === 0 ? <text aria-hidden textAnchor="middle" x={slot * (c + 0.5)} y={height - 6}>{category}</text> : null}
              </g>
            );
          })}
        </svg>
        {active === null ? null : (
          <Readout from={slot * active} to={slot * (active + 1)} width={width}>
            <div>{categories[active]}</div>
            {series.map((s, i) => <div key={s.id}><span className="rv-swatch" style={{ background: colorOf(s, i, s.values[active] ?? 0) }} />{s.label}<strong>{s.values[active] === null ? "–" : say(s.values[active] ?? 0)}</strong></div>)}
          </Readout>
        )}
      </div>
      {legend ?? (series.length > 1 && !signed) ? <Legend items={series.map((s, i) => ({ label: s.label, color: colorOf(s, i, 0) }))} /> : null}
    </figure>
  );
};
