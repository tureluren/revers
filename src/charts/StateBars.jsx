import { useState } from "react";
import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";
import { useNumber } from "../core/provider.jsx";
import { Legend } from "./Legend.jsx";
import { Readout } from "./Readout.jsx";

// A state that things can be in, with its CSS colour.
// StatePart :: {
//   id :: String,
//   label :: String,
//   color :: String
// }

// StateBar :: {
//   key :: String,
//   -- What it is, for example "20:00 – 21:00".
//   name :: String,
//   -- How many per state, by the `id` of a part.
//   values :: Object String Number,
//   -- A dark plane behind it, for example because the machine was off.
//   shaded :: Boolean | Undefined
// }

// A word below the bars; `at` counts in bars from the left, so 0 is the left edge.
// BarTick :: {
//   at :: Number,
//   label :: String
// }

// StateBarsProps :: {
//   ...BaseProps,
//   -- What it shows, for screen readers.
//   label :: String,
//   parts :: [StatePart],
//   bars :: [StateBar],
//   ticks :: [BarTick] | Undefined,
//   -- A line across the bars, for example at this moment.
//   marker :: BarTick | Undefined,
//   -- What is left and right of the marker.
//   sides :: [String, String] | Undefined,
//   -- What a dark plane means.
//   shadedLabel :: String | Undefined,
//   -- When a bar holds nothing.
//   emptyLabel :: String | Undefined,
//   height :: Number | Undefined,
//   selectedKey :: String | Null | Undefined,
//   -- A press on a bar that holds something.
//   onSelect :: (String -> ()) | Undefined
// }

// totalOf :: StateBar -> Number
const totalOf = bar => Object.values(bar.values).reduce((sum, n) => sum + n, 0);

// How many things are in which state, per hour or per day, with a line at now. The first part
// is at the bottom.
// StateBars :: StateBarsProps -> ReactElement
export const StateBars = ({ label, parts, bars, ticks = [], marker, sides, shadedLabel, emptyLabel, height = 180, selectedKey, onSelect, className, id, style }) => {
  const number = useNumber();
  const [ref, width] = useWidth(640);
  const [active, setActive] = useState(null);
  const slot = width / Math.max(1, bars.length);
  const high = Math.max(1, ...bars.map(totalOf));
  // Room for the number above the highest bar.
  const room = height - 22;
  // toLeft :: Number -> String
  const toLeft = at => `${(at / Math.max(1, bars.length)) * 100}%`;
  const seen = active === null ? undefined : bars[active];
  return (
    <figure aria-label={label} className={cx("rv-statebars", className)} id={id} style={style}>
      <div className="rv-statebars-plot" onPointerLeave={() => setActive(null)} ref={ref} style={{ height }}>
        {bars.map((bar, i) => {
          const total = totalOf(bar);
          const says = [bar.name].concat(total === 0 ? [emptyLabel ?? number(0)] : parts.filter(p => bar.values[p.id]).map(p => `${p.label}: ${number(bar.values[p.id] ?? 0)}`)).concat(bar.shaded && shadedLabel ? [shadedLabel] : []).join(", ");
          return (
            <button aria-label={says} aria-pressed={onSelect && selectedKey !== undefined ? bar.key === selectedKey : undefined} className={cx(bar.shaded && "is-shaded", bar.key === selectedKey && "is-selected")} disabled={total === 0 || onSelect === undefined} key={bar.key} onBlur={() => setActive(null)} onClick={() => onSelect?.(bar.key)} onFocus={() => setActive(i)} type="button">
              <span className="rv-statebars-hit" onPointerDown={() => setActive(i)} onPointerEnter={() => setActive(i)}>
                {total > 0 && slot >= 20 ? <b>{number(total)}</b> : null}
                {parts.slice().reverse().map(p => (bar.values[p.id] ? <i key={p.id} style={{ height: Math.max(3, ((bar.values[p.id] ?? 0) / high) * room), background: p.color }} /> : null))}
              </span>
            </button>
          );
        })}
        {marker ? <div aria-hidden className="rv-statebars-marker" style={{ left: toLeft(marker.at) }}><span>{marker.label}</span></div> : null}
        {seen === undefined ? null : (
          <Readout from={slot * (active ?? 0)} to={slot * ((active ?? 0) + 1)} width={width}>
            <div>{seen.name}</div>
            {totalOf(seen) === 0 ? <div>{emptyLabel ?? number(0)}</div> : parts.filter(p => seen.values[p.id]).map(p => <div key={p.id}><span className="rv-swatch" style={{ background: p.color }} />{p.label}<strong>{number(seen.values[p.id] ?? 0)}</strong></div>)}
            {seen.shaded && shadedLabel ? <div>{shadedLabel}</div> : null}
          </Readout>
        )}
      </div>
      {ticks.length === 0 ? null : (
        <div aria-hidden className="rv-statebars-ticks">
          {ticks.map(t => <span className={t.at <= 0 ? "is-start" : t.at >= bars.length ? "is-end" : undefined} key={t.at} style={{ left: toLeft(t.at) }}>{t.label}</span>)}
        </div>
      )}
      {sides && marker ? <div className="rv-statebars-sides"><span style={{ width: toLeft(marker.at) }}>{sides[0]}</span><span>{sides[1]}</span></div> : null}
      <Legend items={parts.map(p => ({ label: p.label, color: p.color })).concat(shadedLabel && bars.some(b => b.shaded) ? [{ label: shadedLabel, color: "var(--rv-shade)" }] : [])} />
    </figure>
  );
};
