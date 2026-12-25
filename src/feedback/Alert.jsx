import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js

// AlertProps :: {
//   ...BaseProps,
//   intent :: Intent | Undefined,
//   title :: Node | Undefined,
//   icon :: IconName | Undefined,
//   -- What someone can do now: buttons.
//   actions :: Node | Undefined,
//   onClose :: (() -> ()) | Undefined,
//   children :: Node | Undefined
// }

// INTENT_ICONS :: Object String IconName
export const INTENT_ICONS = { neutral: "info", info: "info", positive: "check", warning: "warning", negative: "x" };

// Stays until it is solved. Says what happened and what you can do now.
// Alert :: AlertProps -> ReactElement
export const Alert = ({ intent = "info", title, icon, actions, onClose, children, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <div className={cx("rv-alert", `is-${intent}`, className)} id={id} role={intent === "negative" ? "alert" : "status"} style={style}>
      <Icon name={icon ?? INTENT_ICONS[intent]} />
      <div className="rv-alert-words">
        {title ? <strong>{title}</strong> : null}
        {children ? <div>{children}</div> : null}
        {actions ? <div className="rv-alert-actions">{actions}</div> : null}
      </div>
      {onClose ? <button aria-label={messages.close} className="rv-input-button" onClick={onClose} type="button"><Icon name="x" size={18} /></button> : null}
    </div>
  );
};
