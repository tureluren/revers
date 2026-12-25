import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { Tooltip } from "../feedback/Popover.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js

// ButtonVariant :: "primary" | "strong" | "quiet" | "danger" | "bare"

// ButtonProps :: {
//   ...BaseProps,
//   -- One `primary` button per plane, the rest is calm.
//   variant :: ButtonVariant | Undefined,
//   size :: Size | Undefined,
//   icon :: IconName | Undefined,
//   -- After the text.
//   endIcon :: IconName | Undefined,
//   loading :: Boolean | Undefined,
//   disabled :: Boolean | Undefined,
//   -- Why it cannot be used now. It is disabled then, but can have the focus, and shows the reason.
//   disabledReason :: String | Undefined,
//   -- Takes the full width.
//   fill :: Boolean | Undefined,
//   type :: "button" | "submit" | "reset" | Undefined,
//   -- Then it is a link that looks like a button.
//   href :: String | Undefined,
//   -- The file name: the browser saves what is at `href`, instead of opening it.
//   download :: String | Undefined,
//   title :: String | Undefined,
//   pressed :: Boolean | Undefined,
//   onClick :: (MouseEvent -> ()) | Undefined,
//   "aria-label" :: String | Undefined,
//   "aria-expanded" :: Boolean | Undefined,
//   "aria-controls" :: String | Undefined,
//   "aria-describedby" :: String | Undefined,
//   children :: Node | Undefined
// }

// Does something, or goes somewhere with `href`.
// Button :: ButtonProps -> ReactElement
export const Button = ({ variant = "quiet", size = "medium", icon, endIcon, loading, disabled, disabledReason, fill, type = "button", href, download, title, pressed, onClick, children, className, id, style, ...aria }) => {
  const { link: Link } = useRevers();
  const iconSize = size === "small" ? 16 : 20;
  const classes = cx("rv-button", `is-${variant}`, `is-${size}`, fill && "is-fill", !children && "is-icon", className);
  const content = (
    <>
      {loading ? <span aria-hidden className="rv-spin" /> : icon ? <Icon name={icon} size={iconSize} /> : null}
      {children ? <span className="rv-button-text">{children}</span> : null}
      {endIcon ? <Icon name={endIcon} size={iconSize} /> : null}
    </>
  );
  if (disabledReason) {
    return (
      <Tooltip content={disabledReason}>
        <button {...aria} aria-description={disabledReason} aria-disabled className={classes} id={id} onClick={e => e.preventDefault()} style={style} type="button">{content}</button>
      </Tooltip>
    );
  }
  if (href !== undefined && download !== undefined && !disabled) {
    return <a aria-label={aria["aria-label"]} className={classes} download={download} href={href} onClick={onClick} style={style} title={title}>{content}</a>;
  }
  if (href !== undefined && !disabled) {
    return <Link aria-label={aria["aria-label"]} className={classes} href={href} onClick={onClick} style={style} title={title}>{content}</Link>;
  }
  return (
    <button {...aria} aria-busy={loading || undefined} aria-pressed={pressed} className={classes} disabled={disabled || loading} id={id} onClick={onClick} style={style} title={title} type={type}>
      {content}
    </button>
  );
};
