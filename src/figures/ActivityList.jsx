import { cx } from "../core/cx.js";
import { Icon } from "../icons/Icon.jsx";
import { StatusDot } from "./Tag.jsx";
// ::types ../icons/paths.js

// ActivityListProps :: {
//   ...BaseProps,
//   -- What these have in common.
//   title :: Node | Undefined,
//   children :: Node
// }

// Things that run, one line each, on one quiet plane. Holds `ActivityRow`s.
// ActivityList :: ActivityListProps -> ReactElement
export const ActivityList = ({ title, children, className, id, style }) => (
  <section className={cx("rv-activity", className)} id={id} style={style}>
    {title ? <h3>{title}</h3> : null}
    <ul>{children}</ul>
  </section>
);

// ActivityRowProps :: {
//   ...BaseProps,
//   title :: String,
//   icon :: IconName,
//   -- In a few words, for example "Working" or "Stopped".
//   status :: Node,
//   intent :: Intent | Undefined,
//   -- It is working on something right now: a light runs along the line.
//   busy :: Boolean | Undefined,
//   -- Quietly next to the title.
//   note :: Node | Undefined,
//   -- At the end of the line: a `Menu` or an icon button.
//   actions :: Node | Undefined,
//   -- Below the line, for the few that have more to say.
//   children :: Node | Undefined
// }

// Something that runs, and what it is doing now.
// ActivityRow :: ActivityRowProps -> ReactElement
export const ActivityRow = ({ title, icon, status, intent = "neutral", busy, note, actions, children, className, id, style }) => (
  <li className={cx("rv-activity-row", `is-${intent}`, busy && "is-busy", className)} id={id} style={style}>
    <div className="rv-activity-line">
      <Icon name={icon} size={20} />
      <div className="rv-activity-words">
        <strong>{title}</strong>
        {note ? <span>{note}</span> : null}
      </div>
      <StatusDot intent={intent}>{status}</StatusDot>
      {actions ? <div className="rv-activity-actions">{actions}</div> : null}
    </div>
    <div className="rv-activity-more">{children}</div>
  </li>
);
