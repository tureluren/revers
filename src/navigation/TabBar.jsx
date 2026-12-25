import { useEffect, useRef } from "react";
import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";

// TabItem :: {
//   id :: String,
//   label :: Node,
//   -- Then the tab is a link.
//   href :: String | Undefined
// }

// TabBarProps :: {
//   ...BaseProps,
//   -- For screen readers.
//   label :: String,
//   tabs :: [TabItem],
//   active :: String,
//   -- For tabs without `href`.
//   onChange :: (String -> ()) | Undefined
// }

// Pages next to each other. When they do not fit, the bar slides.
// TabBar :: TabBarProps -> ReactElement
export const TabBar = ({ label, tabs, active, onChange, className, id, style }) => {
  const { link: Link } = useRevers();
  const bar = useRef(null);
  // Bring the active tab into view, without moving the page.
  useEffect(() => {
    const element = bar.current;
    const current = element?.querySelector("[aria-current]");
    if (element && current) element.scrollLeft = current.offsetLeft - (element.clientWidth - current.offsetWidth) / 2;
  }, [active]);
  return (
    <nav aria-label={label} className={cx("rv-tabbar", className)} id={id} ref={bar} style={style}>
      {tabs.map(t => {
        const current = t.id === active ? "page" : undefined;
        return t.href !== undefined
          ? <Link aria-current={current} className="rv-tab" href={t.href} key={t.id}>{t.label}</Link>
          : <button aria-current={current} className="rv-tab" key={t.id} onClick={() => onChange?.(t.id)} type="button">{t.label}</button>;
      })}
    </nav>
  );
};
