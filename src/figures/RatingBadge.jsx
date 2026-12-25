import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// RatingBadgeProps :: {
//   ...BaseProps,
//   -- `null` has no rating yet.
//   value :: Number | Null,
//   -- The ends of the scale, for the colour.
//   min :: Number | Undefined,
//   max :: Number | Undefined,
//   digits :: Number | Undefined,
//   -- Other text in the same colour, for example points instead of a rating.
//   text :: String | Undefined,
//   -- What the number is, for the mouse and for screen readers.
//   title :: String | Undefined,
//   -- Provisional: gets a dashed edge.
//   uncertain :: Boolean | Undefined,
//   large :: Boolean | Undefined
// }

// From low to high in five steps, always with the number in it.
// RatingBadge :: RatingBadgeProps -> ReactElement
export const RatingBadge = ({ value, min = 0, max = 100, digits = 0, text, title, uncertain, large, className, id, style }) => {
  const number = useNumber();
  const part = value === null ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min || 1)));
  const step = value === null ? "none" : String(Math.min(5, Math.floor(part * 5) + 1));
  return (
    <span className={cx("rv-rating", `is-step-${step}`, uncertain && "is-uncertain", large && "is-large", className)} id={id} style={style} title={title}>
      {title ? <span className="rv-sr">{title}: </span> : null}
      {text ?? number(value, { digits })}
    </span>
  );
};
