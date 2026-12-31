import { useState } from "react";
import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";
import { useNumber } from "../core/provider.jsx";
import { Readout } from "./Readout.jsx";

// MiniBarsProps :: {
//   ...BaseProps,
//   -- What it shows, for screen readers.
//   label :: String,
//   -- The oldest first; the last one stands out.
//   values :: [Number],
//   height :: Number | Undefined,
//   -- What it shows, in view above the bars.
//   caption :: Node | Undefined,
//   -- At the end of that line, for example the total.
//   aside :: Node | Undefined,
//   -- What each bar is, for example "14:00 – 15:00". Pointing at a bar then shows its number.
//   names :: [String] | Undefined,
//   -- Below the bars, spread from the first to the last.
//   axis :: [String] | Undefined,
//   -- When there was nothing to measure, for example because the machine was off: a shade
//   -- instead of an empty place. In the same order as `values`.
//   off :: [Boolean] | Undefined,
//   -- What to say then instead of the number.
//   offLabel :: String | Undefined,
//   formatValue :: (Number -> String) | Undefined
// }

// barHeight :: (Number, Number) -> Number | String
const barHeight = (value, high) => (value === 0 ? 2 : Math.max(8, Math.round((value / high) * 100)) + "%");

// How busy it was, for example per hour: small bars, as wide as the place it is in. Without
// `caption`, `names` and `axis` they are only an impression.
// MiniBars :: MiniBarsProps -> ReactElement
export const MiniBars = ({ label, values, height = 34, caption, aside, names, axis, off, offLabel, formatValue, className, id, style }) => {
  const number = useNumber();
  const [ref, width] = useWidth(300);
  const [active, setActive] = useState(null);
  const high = Math.max(1, ...values);
  if (caption === undefined && names === undefined && axis === undefined) {
    return (
      <div aria-label={label} className={cx("rv-minibars", className)} id={id} role="img" style={{ height, ...style }}>
        {values.map((v, i) => <span key={i} style={{ height: barHeight(v, high) }} />)}
      </div>
    );
  }
  // isOff :: Number -> Boolean
  const isOff = i => values[i] === 0 && off !== undefined && off[i] === true;
  const slot = width / Math.max(1, values.length);
  return (
    <figure className={cx("rv-minibars-figure", className)} id={id} ref={ref} style={style}>
      {caption === undefined ? null : <figcaption><strong>{caption}</strong>{aside === undefined ? null : <span>{aside}</span>}</figcaption>}
      <div aria-label={label} className="rv-minibars is-named" onPointerLeave={() => setActive(null)} role="img" style={{ height }}>
        {values.map((v, i) => <span className={isOff(i) ? "is-off" : undefined} key={i} onPointerDown={() => setActive(i)} onPointerEnter={() => setActive(i)}><i style={{ height: isOff(i) ? "100%" : barHeight(v, high) }} /></span>)}
      </div>
      {axis === undefined ? null : <div aria-hidden className="rv-minibars-axis">{axis.map((text, i) => <span key={i}>{text}</span>)}</div>}
      {names === undefined || active === null || names[active] === undefined ? null : (
        <Readout from={slot * active} to={slot * (active + 1)} width={width}><div>{names[active]}<strong>{isOff(active) && offLabel !== undefined ? offLabel : formatValue === undefined ? number(values[active] ?? 0) : formatValue(values[active] ?? 0)}</strong></div></Readout>
      )}
    </figure>
  );
};
