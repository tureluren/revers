import { cloneElement, useId, useRef, useState } from "react";
import { cx } from "../core/cx.js";
import { useControlled, useDismiss, useFloating } from "../core/hooks.js";
import { Portal } from "../core/Portal.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js

// TriggerProps :: {
//   onClick :: (MouseEvent -> ()) | Undefined,
//   "aria-expanded" :: Boolean | Undefined,
//   "aria-controls" :: String | Undefined,
//   "aria-describedby" :: String | Undefined
// }

// TooltipProps :: {
//   ...BaseProps,
//   content :: Node,
//   placement :: Placement | Undefined,
//   -- One element that can have the focus.
//   children :: ReactElement
// }

// Explains a word or a button, on hover and on focus.
// Tooltip :: TooltipProps -> ReactElement
export const Tooltip = ({ content, placement = "top", children, className, id, style }) => {
  const [open, setOpen] = useState(false);
  const own = useId();
  const tipId = id ?? own;
  const anchor = useRef(null);
  const floating = useRef(null);
  const place = useFloating(open, anchor, floating, placement);
  useDismiss(open, [anchor], () => setOpen(false));
  return (
    <span className="rv-anchor" onBlur={() => setOpen(false)} onFocus={() => setOpen(true)} onPointerEnter={() => setOpen(true)} onPointerLeave={() => setOpen(false)} ref={anchor}>
      {cloneElement(children, { "aria-describedby": open ? tipId : undefined })}
      {open ? <Portal><div className={cx("rv-tooltip", className)} id={tipId} ref={floating} role="tooltip" style={{ ...style, ...place }}>{content}</div></Portal> : null}
    </span>
  );
};

// PopoverProps :: {
//   ...BaseProps,
//   -- What it shows, for screen readers.
//   label :: String,
//   content :: Node,
//   placement :: Placement | Undefined,
//   open :: Boolean | Undefined,
//   onOpenChange :: (Boolean -> ()) | Undefined,
//   -- The button that opens it.
//   children :: ReactElement
// }

const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex='0']";

// A small plane next to a button, for more explanation or a few controls.
// Popover :: PopoverProps -> ReactElement
export const Popover = ({ label, content, placement = "bottom", open, onOpenChange, children, className, id, style }) => {
  const [isOpen, setOpen] = useControlled(open, false, onOpenChange);
  const own = useId();
  const popId = id ?? own;
  const anchor = useRef(null);
  const floating = useRef(null);
  const place = useFloating(isOpen, anchor, floating, placement);
  const close = () => {
    const inside = floating.current?.contains(document.activeElement);
    setOpen(false);
    if (inside) anchor.current?.querySelector(FOCUSABLE)?.focus();
  };
  useDismiss(isOpen, [anchor, floating], close);
  // leave :: FocusEvent -> ()
  const leave = event => {
    const to = event.relatedTarget;
    if (to instanceof Node && !anchor.current?.contains(to) && !floating.current?.contains(to)) setOpen(false);
  };
  return (
    <span className="rv-anchor" ref={anchor}>
      {cloneElement(children, {
        "aria-expanded": isOpen,
        "aria-controls": isOpen ? popId : undefined,
        onClick: event => {
          children.props.onClick?.(event);
          setOpen(!isOpen);
        }
      })}
      {isOpen ? (
        <Portal>
          <div aria-label={label} className={cx("rv-surface rv-on-paper rv-popover", className)} id={popId} onBlur={leave} ref={floating} role="dialog" style={{ ...style, ...place }}>{content}</div>
        </Portal>
      ) : null}
    </span>
  );
};

// MenuAction :: {
//   label :: String,
//   icon :: IconName | Undefined,
//   description :: String | Undefined,
//   active :: Boolean | Undefined,
//   disabled :: Boolean | Undefined,
//   danger :: Boolean | Undefined,
//   onSelect :: () -> ()
// }

// MenuProps :: {
//   ...BaseProps,
//   label :: String,
//   items :: [MenuAction],
//   placement :: Placement | Undefined,
//   -- The button that opens it.
//   children :: ReactElement
// }

// Actions behind one button.
// Menu :: MenuProps -> ReactElement
export const Menu = ({ label, items, placement = "bottom-start", children, className, id, style }) => {
  const [open, setOpen] = useState(false);
  const list = useRef(null);
  // move :: Number -> ()
  const move = by => {
    const buttons = Array.from(list.current?.querySelectorAll("button:not([disabled])") ?? []);
    if (buttons.length === 0) return;
    const at = buttons.findIndex(b => b === document.activeElement);
    buttons[(at + by + buttons.length) % buttons.length]?.focus();
  };
  return (
    <Popover
      className={cx("is-menu", className)}
      content={(
        <ul
          className="rv-menu"
          onKeyDown={e => {
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            e.preventDefault();
            move(e.key === "ArrowDown" ? 1 : -1);
          }}
          ref={list}
        >
          {items.map((item, i) => (
            <li key={item.label}>
              <button
                aria-current={item.active ? "true" : undefined}
                autoFocus={i === 0}
                className={cx("rv-menu-item", item.danger && "is-danger")}
                disabled={item.disabled}
                onClick={() => {
                  setOpen(false);
                  item.onSelect();
                }}
                type="button"
              >
                {item.icon ? <Icon name={item.icon} /> : null}
                <span>{item.label}{item.description ? <small>{item.description}</small> : null}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      id={id}
      label={label}
      onOpenChange={setOpen}
      open={open}
      placement={placement}
      style={style}
    >
      {children}
    </Popover>
  );
};
