import { createElement } from "react";
import { cx } from "../core/cx.js";
import { ICONS } from "./paths.js";

// IconProps :: {
//   ...BaseProps,
//   name :: IconName,
//   -- In pixels.
//   size :: Number | Undefined,
//   -- Only when the icon says something that no text says.
//   label :: String | Undefined
// }

// A line icon in the colour of the text around it.
// Icon :: IconProps -> ReactElement
export const Icon = ({ name, size = 20, label, className, id, style }) => (
  <svg
    aria-hidden={label ? undefined : true}
    aria-label={label}
    className={cx("rv-icon", className)}
    fill="none"
    height={size}
    id={id}
    role={label ? "img" : undefined}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2.4}
    style={style}
    viewBox="0 0 24 24"
    width={size}
  >
    {ICONS[name].map(([tag, attributes], i) => createElement(tag, { ...attributes, key: i }))}
  </svg>
);
