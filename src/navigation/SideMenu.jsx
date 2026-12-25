import { Fragment } from "react";
import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js

// MenuLink :: {
//   label :: String,
//   -- Where it goes. Left out: it does something, see `onSelect`.
//   href :: String | Undefined,
//   onSelect :: (() -> ()) | Undefined,
//   icon :: IconName | Undefined,
//   active :: Boolean | Undefined,
//   -- Something behind this link asks for attention: say what.
//   attention :: String | Undefined,
//   -- A number behind the label, for example how many are running.
//   count :: Number | Undefined
// }

// MenuGroup :: {
//   label :: String | Undefined,
//   links :: [MenuLink]
// }

// SideMenuProps :: {
//   ...BaseProps,
//   -- For screen readers.
//   label :: String,
//   brand :: Node | Undefined,
//   -- The parts of a larger app, as a row of icons. Every part has its own `groups`.
//   areas :: [MenuLink] | Undefined,
//   -- Below the brand.
//   header :: Node | Undefined,
//   groups :: [MenuGroup],
//   -- At the bottom, for example the theme and logging out.
//   footer :: Node | Undefined
// }

// EntryProps :: {
//   item :: MenuLink,
//   -- Only the icon; the label is for the mouse and for screen readers.
//   small :: Boolean | Undefined
// }

// Entry :: EntryProps -> ReactElement
const Entry = ({ item, small }) => {
  const { link: Link } = useRevers();
  const current = item.active ? "page" : undefined;
  const className = small ? "rv-sidemenu-area" : "rv-sidemenu-link";
  const mark = item.count !== undefined ? <span className={cx("rv-count", item.attention && "is-attention")} title={item.attention}>{item.count}{item.attention ? <span className="rv-sr">{", " + item.attention}</span> : null}</span>
    : item.attention ? <span aria-label={item.attention} className="rv-attention" role="img" title={item.attention} /> : null;
  const content = (
    <>
      {item.icon ? <Icon name={item.icon} /> : null}
      {small ? null : <span>{item.label}</span>}
      {mark}
    </>
  );
  const names = small ? { "aria-label": item.label, title: item.label } : {};
  return item.href !== undefined
    ? <Link {...names} aria-current={current} className={className} href={item.href} onClick={item.onSelect}>{content}</Link>
    : <button {...names} className={className} data-rv-closes="" onClick={item.onSelect} type="button">{content}</button>;
};

// The main menu. It stays dark in both themes, so that the content gets the colour.
// SideMenu :: SideMenuProps -> ReactElement
export const SideMenu = ({ label, brand, areas, header, groups, footer, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <div className={cx("rv-surface rv-on-menu rv-sidemenu", className)} id={id} style={style}>
      {brand ? <div className="rv-sidemenu-brand">{brand}</div> : null}
      {areas ? (
        <nav aria-label={messages.areas} className="rv-sidemenu-areas">
          <ul>{areas.map(a => <li key={a.label}><Entry item={a} small /></li>)}</ul>
        </nav>
      ) : null}
      {header}
      <nav aria-label={label} className="rv-sidemenu-main">
        {groups.map((g, i) => (
          <Fragment key={g.label ?? i}>
            {g.label ? <div className="rv-sidemenu-group">{g.label}</div> : null}
            <ul>
              {g.links.map(l => (
                <li key={l.label}><Entry item={l} /></li>
              ))}
            </ul>
          </Fragment>
        ))}
      </nav>
      {footer ? <div className="rv-sidemenu-footer">{footer}</div> : null}
    </div>
  );
};
