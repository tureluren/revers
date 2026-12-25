import { cx } from "../core/cx.js";

// Align :: "start" | "center" | "end" | "stretch" | "baseline"
// Justify :: "start" | "center" | "end" | "between"
// BoxTag :: "div" | "section" | "article" | "header" | "footer" | "main" | "aside" | "form" | "ul" | "ol" | "li" | "span"

// BoxProps :: {
//   ...BaseProps,
//   direction :: "row" | "column" | Undefined,
//   -- The space between the children, in steps of 4 pixels.
//   gap :: Number | Undefined,
//   -- The space inside: one to four numbers in steps of 4 pixels, as in CSS ("4 2").
//   padding :: String | Undefined,
//   align :: Align | Undefined,
//   justify :: Justify | Undefined,
//   wrap :: Boolean | Undefined,
//   -- Takes the space that is left.
//   fill :: Boolean | Undefined,
//   -- Stands below each other from this screen down.
//   stackBelow :: Breakpoint | Undefined,
//   -- Is not shown on this screen and smaller.
//   hideBelow :: Breakpoint | Undefined,
//   as :: BoxTag | Undefined,
//   onClick :: (MouseEvent -> ()) | Undefined,
//   children :: Node | Undefined
// }

const FLEX = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline", between: "space-between" };
// steps :: String -> String
const steps = padding => padding.trim().split(/\s+/).map(n => Number(n) * 4 + "px").join(" ");

// Puts things next to or below each other.
// Box :: BoxProps -> ReactElement
export const Box = ({ direction = "row", gap = 0, padding, align, justify, wrap, fill, stackBelow, hideBelow, as: Tag = "div", onClick, children, className, id, style }) => {
  // own :: Style
  const own = {
    flexDirection: direction,
    gap: gap * 4 || undefined,
    padding: padding ? steps(padding) : undefined,
    alignItems: align ? FLEX[align] : undefined,
    justifyContent: justify ? FLEX[justify] : undefined,
    flexWrap: wrap ? "wrap" : undefined,
    ...style
  };
  return (
    <Tag className={cx("rv-box", fill && "is-fill", stackBelow && `rv-stack-${stackBelow}`, hideBelow && `rv-hide-${hideBelow}`, className)} id={id} onClick={onClick} style={own}>
      {children}
    </Tag>
  );
};
