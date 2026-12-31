import { cx } from "../core/cx.js";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js

// MarkProps :: {
//   ...BaseProps,
//   icon :: IconName,
//   -- Which of the eight colours of the parts of a whole, from 1. Give one thing the same colour everywhere.
//   color :: Number,
//   -- In pixels.
//   size :: Number | Undefined,
//   -- Only when no name stands next to it.
//   label :: String | Undefined
// }

// A small coloured square with an icon, to recognise the same thing on every page.
// Mark :: MarkProps -> ReactElement
export const Mark = ({ icon, color, size = 26, label, className, id, style }) => (
  <span className={cx("rv-mark", className)} id={id} style={{ "--rv-mark": `var(--rv-share-${((color - 1) % 8) + 1})`, width: size, height: size, ...style }} title={label}>
    <Icon label={label} name={icon} size={Math.round(size * 0.62)} />
  </span>
);
