import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// ChangeBadgeProps :: {
//   ...BaseProps,
//   -- `null` is unknown and becomes a dash.
//   value :: Number | Null,
//   digits :: Number | Undefined,
//   -- The value is a fraction: 0.0241 becomes +2.41%.
//   percent :: Boolean | Undefined,
//   -- Only coloured text, for in a table with many of them.
//   bare :: Boolean | Undefined,
//   -- Lower is better, as for a rank or a cost.
//   lowerIsBetter :: Boolean | Undefined,
//   title :: String | Undefined
// }

// A change, with a sign as well as a colour.
// ChangeBadge :: ChangeBadgeProps -> ReactElement
export const ChangeBadge = ({ value, digits, percent, bare, lowerIsBetter, title, className, id, style }) => {
  const number = useNumber();
  const text = number(value, { digits: digits ?? (percent ? 2 : undefined), percent, signed: true });
  const direction = value === null || !/[1-9]/.test(text) ? 0 : Math.sign(value) * (lowerIsBetter ? -1 : 1);
  return (
    <span className={cx("rv-change", bare && "is-bare", direction > 0 ? "is-up" : direction < 0 ? "is-down" : "is-flat", className)} id={id} style={style} title={title}>{text}</span>
  );
};
