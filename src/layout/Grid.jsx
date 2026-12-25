import { cx } from "../core/cx.js";

// A number for each kind of screen. A screen that is left out takes the number of the smaller one.
// PerScreen :: {
//   phone :: Number | Undefined,
//   tablet :: Number | Undefined,
//   desktop :: Number | Undefined
// }

// GridProps :: {
//   ...BaseProps,
//   -- As many columns as fit, none narrower than this many pixels.
//   minWidth :: Number | Undefined,
//   -- A number of equal columns, or one for each kind of screen; or your own as in CSS ("2fr 1fr"), which is one column below 1025 pixels.
//   columns :: Number | String | PerScreen | Undefined,
//   -- In steps of 4 pixels. Zero lets colour planes touch.
//   gap :: Number | Undefined,
//   children :: Node | Undefined
// }

// Variables :: Style

// columnsOf :: Number | PerScreen -> Variables
const columnsOf = columns => {
  if (typeof columns === "number") return { "--rv-cols-phone": columns, "--rv-cols-tablet": columns, "--rv-cols-desktop": columns };
  const { phone = 1, tablet = phone, desktop = tablet } = columns;
  return { "--rv-cols-phone": phone, "--rv-cols-tablet": tablet, "--rv-cols-desktop": desktop };
};

// Columns of equal height that fold up on a small screen. Use `GridItem` for parts that are wider than one column.
// Grid :: GridProps -> ReactElement
export const Grid = ({ minWidth = 280, columns, gap = 0, children, className, id, style }) => {
  const counted = columns !== undefined && typeof columns !== "string";
  const own = columns === undefined || typeof columns === "string"
    ? { gridTemplateColumns: columns ?? `repeat(auto-fit, minmax(min(100%, ${minWidth}px), 1fr))` }
    : columnsOf(columns);
  return (
    <div className={cx("rv-grid", counted && "is-counted", typeof columns === "string" && "is-fixed", className)} id={id} style={{ ...own, gap: gap * 4, ...style }}>
      {children}
    </div>
  );
};

// GridItemProps :: {
//   ...BaseProps,
//   -- How many columns wide. A plain number counts from 768 pixels; on a phone the part then has the whole width.
//   span :: Number | PerScreen | Undefined,
//   children :: Node | Undefined
// }

// spansOf :: Number | PerScreen -> Variables
const spansOf = span => {
  const { phone, tablet = phone, desktop = tablet } = typeof span === "number" ? { tablet: span } : span;
  // place :: Number | Undefined -> String
  const place = n => (n === undefined ? "1 / -1" : `span ${n}`);
  return { "--rv-span-phone": place(phone), "--rv-span-tablet": place(tablet), "--rv-span-desktop": place(desktop) };
};

// A part of a `Grid` with a width of its own on every screen. Without `span` it has the whole width.
// GridItem :: GridItemProps -> ReactElement
export const GridItem = ({ span = {}, children, className, id, style }) => (
  <div className={cx("rv-grid-item", className)} id={id} style={{ ...spansOf(span), ...style }}>{children}</div>
);

// PageColumnProps :: {
//   ...BaseProps,
//   children :: Node | Undefined
// }

// A column of a page, inside a `Grid`: planes below each other. The last one reaches down to the end of the row.
// PageColumn :: PageColumnProps -> ReactElement
export const PageColumn = ({ children, className, id, style }) => (
  <div className={cx("rv-page-column", className)} id={id} style={style}>{children}</div>
);
