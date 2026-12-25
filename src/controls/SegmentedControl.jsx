import { useId } from "react";
import { cx } from "../core/cx.js";

// SegmentedControlProps :: {
//   ...BaseProps,
//   -- What you choose, for screen readers.
//   label :: String,
//   options :: [Option],
//   value :: String,
//   onChange :: String -> (),
//   -- Smaller, for in a table or a header.
//   small :: Boolean | Undefined
// }

// One choice out of two to five.
// SegmentedControl :: SegmentedControlProps -> ReactElement
export const SegmentedControl = ({ label, options, value, onChange, small, className, id, style }) => {
  const name = useId();
  return (
    <div aria-label={label} className={cx("rv-segments", small && "is-small", className)} id={id} role="radiogroup" style={style}>
      {options.map(o => (
        <label className="rv-segment" key={o.value}>
          <input checked={o.value === value} disabled={o.disabled} name={name} onChange={() => onChange(o.value)} type="radio" value={o.value} />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
};
