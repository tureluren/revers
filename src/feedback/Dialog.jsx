import { useId, useLayoutEffect, useRef } from "react";
import { cx } from "../core/cx.js";
import { Portal } from "../core/Portal.jsx";
import { useRevers } from "../core/provider.jsx";
import { Button } from "../controls/Button.jsx";
import { IconButton } from "../controls/IconButton.jsx";
import { Text } from "../layout/Text.jsx";

// PanelProps :: {
//   ...BaseProps,
//   onClose :: () -> (),
//   title :: Node,
//   -- At the bottom; the most important one first.
//   actions :: Node | Undefined,
//   -- In pixels. Never wider than the screen.
//   width :: Number | Undefined,
//   children :: Node | Undefined
// }

// DialogProps :: {
//   ...PanelProps,
//   open :: Boolean
// }

// For a choice or a small form. Escape and a press outside close it.
// Dialog :: DialogProps -> ReactElement | Null
export const Dialog = ({ open, ...rest }) => (open ? <Portal><Panel {...rest} /></Portal> : null);

// A component of its own: the portal may be there later than the dialog, and this only mounts inside it.
// Panel :: PanelProps -> ReactElement
const Panel = ({ onClose, title, actions, width = 520, children, className, id, style }) => {
  const { messages } = useRevers();
  const ref = useRef(null);
  const titleId = useId();
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const before = document.activeElement;
    // The browser keeps the focus inside.
    if (element.showModal) element.showModal();
    else element.setAttribute("open", "");
    return () => {
      element.close?.();
      if (before instanceof HTMLElement) before.focus();
    };
  }, []);
  return (
    <dialog
      aria-labelledby={titleId}
      className={cx("rv-surface rv-on-paper rv-dialog", className)}
      id={id}
      onCancel={e => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={e => (e.target === ref.current ? onClose() : undefined)}
      ref={ref}
      style={{ width, ...style }}
    >
      <div className="rv-dialog-inside">
        <header>
          <Text as="h2" id={titleId} variant="heading">{title}</Text>
          <IconButton icon="x" label={messages.close} onClick={onClose} variant="bare" />
        </header>
        {children ? <div className="rv-dialog-body">{children}</div> : null}
        {actions ? <footer>{actions}</footer> : null}
      </div>
    </dialog>
  );
};

// ConfirmDialogProps :: {
//   ...BaseProps,
//   open :: Boolean,
//   title :: Node,
//   -- Name what happens: "Delete list", not "OK".
//   confirmLabel :: String,
//   cancelLabel :: String | Undefined,
//   -- For what you cannot undo.
//   danger :: Boolean | Undefined,
//   loading :: Boolean | Undefined,
//   onConfirm :: () -> (),
//   onCancel :: () -> (),
//   children :: Node | Undefined
// }

// Asks first, for what you do not just turn back.
// ConfirmDialog :: ConfirmDialogProps -> ReactElement
export const ConfirmDialog = ({ open, title, confirmLabel, cancelLabel, danger, loading, onConfirm, onCancel, children, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <Dialog
      actions={(
        <>
          <Button loading={loading} onClick={onConfirm} variant={danger ? "danger" : "primary"}>{confirmLabel}</Button>
          <Button onClick={onCancel}>{cancelLabel ?? messages.cancel}</Button>
        </>
      )}
      className={className}
      id={id}
      onClose={onCancel}
      open={open}
      style={style}
      title={title}
      width={440}
    >
      {children}
    </Dialog>
  );
};
