import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js

// TagProps :: {
//   ...BaseProps,
//   intent :: Intent | Undefined,
//   -- On its own colour. Only for the one label nobody may miss.
//   strong :: Boolean | Undefined,
//   icon :: IconName | Undefined,
//   title :: String | Undefined,
//   onRemove :: (() -> ()) | Undefined,
//   onClick :: (() -> ()) | Undefined,
//   children :: Node | Undefined
// }

// A small label. The colour is a dot next to the word, so ten of them in a table stay calm.
// Tag :: TagProps -> ReactElement
export const Tag = ({ intent = "neutral", strong, icon, title, onRemove, onClick, children, className, id, style }) => {
  const { messages } = useRevers();
  const classes = cx("rv-tag", `is-${intent}`, strong && "is-strong", (onClick || onRemove) && "is-active", className);
  const content = <>{icon ? <Icon name={icon} size={16} /> : null}<span>{children}</span></>;
  if (onClick) return <button className={classes} id={id} onClick={onClick} style={style} title={title} type="button">{content}</button>;
  return (
    <span className={classes} id={id} style={style} title={title}>
      {content}
      {onRemove ? <button aria-label={messages.remove} className="rv-input-button" onClick={onRemove} type="button"><Icon name="x" size={14} /></button> : null}
    </span>
  );
};

// StatusDotProps :: {
//   ...BaseProps,
//   intent :: Intent | Undefined,
//   -- Something is going on right now.
//   busy :: Boolean | Undefined,
//   -- Next to the dot. A colour alone says nothing.
//   children :: Node
// }

// The state of something, as a dot with a word.
// StatusDot :: StatusDotProps -> ReactElement
export const StatusDot = ({ intent = "neutral", busy, children, className, id, style }) => (
  <span className={cx("rv-status", `is-${intent}`, busy && "is-busy", className)} id={id} style={style}>{children}</span>
);
