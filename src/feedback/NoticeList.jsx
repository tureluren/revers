import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js
import { INTENT_ICONS } from "./Alert.jsx";

// Notice :: {
//   key :: String,
//   title :: Node,
//   -- One line: why, or since when.
//   detail :: Node | Undefined,
//   intent :: Intent | Undefined,
//   icon :: IconName | Undefined,
//   -- Where to solve it.
//   href :: String | Undefined,
//   -- A button that solves it right here.  With `href` the words still lead to the page.
//   action :: Node | Undefined
// }

// NoticeListProps :: {
//   ...BaseProps,
//   -- What the list is about, for screen readers.
//   label :: String,
//   items :: [Notice],
//   -- Without items: that all is well.
//   empty :: Node | Undefined,
//   -- Each notice on its own soft tile, for a list that is a block of its own on the page.
//   tiles :: Boolean | Undefined
// }

// What needs attention, one line each. For a single message that has to stand out, use `Alert`.
// NoticeList :: NoticeListProps -> ReactElement | Null
export const NoticeList = ({ label, items, empty, tiles, className, id, style }) => {
  const { link: Link } = useRevers();
  if (items.length === 0) return empty ? <div className={cx("rv-notices-empty", tiles && "is-tiles", className)} id={id} style={style}><Icon name="check" />{empty}</div> : null;
  return (
    <ul aria-label={label} className={cx("rv-notices", tiles && "is-tiles", className)} id={id} style={style}>
      {items.map(({ key, title, detail, intent = "warning", icon, href, action }) => {
        const words = <><strong>{title}</strong>{detail ? <small>{detail}</small> : null}</>;
        return (
          <li className={`is-${intent}`} key={key}>
            <Icon name={icon ?? INTENT_ICONS[intent]} />
            {href === undefined ? <span className="rv-notice">{words}</span> : <Link className="rv-notice" href={href}>{words}</Link>}
            {action ? <span className="rv-notice-action">{action}</span> : null}
            {href === undefined || action ? null : <Icon className="rv-notice-go" name="chevron-right" size={18} />}
          </li>
        );
      })}
    </ul>
  );
};
