import { cx } from "../core/cx.js";

// LegendItem :: {
//   label :: String,
//   -- A CSS colour.
//   color :: String
// }

// LegendProps :: {
//   ...BaseProps,
//   items :: [LegendItem],
//   -- After the colours, one more remark.
//   children :: Node | Undefined
// }

// Which colour is what.
// Legend :: LegendProps -> ReactElement
export const Legend = ({ items, children, className, id, style }) => (
  <div className={cx("rv-legend", className)} id={id} style={style}>
    {items.map((item, i) => <span key={i}><span className="rv-swatch" style={{ background: item.color }} />{item.label}</span>)}
    {children ? <span>{children}</span> : null}
  </div>
);
