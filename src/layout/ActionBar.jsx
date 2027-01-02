import { cx } from "../core/cx.js";

// ActionBarProps :: {
//   ...BaseProps,
//   -- What is waiting, for example "2 changes" or "3 selected".
//   children :: Node,
//   -- The buttons; the most important one last.
//   actions :: Node
// }

// Stays at the bottom of the screen while there is something to save, or while rows have a tick.
// ActionBar :: ActionBarProps -> ReactElement
export const ActionBar = ({ children, actions, className, id, style }) => (
  <div aria-live="polite" className={cx("rv-surface rv-on-paper rv-actionbar", className)} id={id} role="status" style={style}>
    <div className="rv-actionbar-words">{children}</div>
    <div className="rv-actionbar-buttons">{actions}</div>
  </div>
);
