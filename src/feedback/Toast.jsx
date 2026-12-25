import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { cx } from "../core/cx.js";
import { Portal } from "../core/Portal.jsx";
import { useRevers } from "../core/provider.jsx";
import { Icon } from "../icons/Icon.jsx";
import { INTENT_ICONS } from "./Alert.jsx";

// ToastMessage :: {
//   text :: Node,
//   intent :: Intent | Undefined,
//   -- One thing to do, for example "Undo".
//   actionLabel :: String | Undefined,
//   onAction :: (() -> ()) | Undefined,
//   -- In milliseconds. Zero stays until it is closed.
//   duration :: Number | Undefined
// }

// ToastProps :: {
//   ...BaseProps,
//   message :: ToastMessage,
//   onClose :: () -> ()
// }

// One message at the edge of the screen. Goes away after four seconds, but waits under the mouse.
// Toast :: ToastProps -> ReactElement
export const Toast = ({ message, onClose, className, id, style }) => {
  const { messages } = useRevers();
  const { text, intent = "neutral", actionLabel, onAction, duration = 4000 } = message;
  const [held, setHeld] = useState(false);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    if (held || duration === 0) return undefined;
    const timer = setTimeout(() => close.current(), duration);
    return () => clearTimeout(timer);
  }, [held, duration]);
  return (
    <div className={cx("rv-toast", `is-${intent}`, className)} id={id} onBlur={() => setHeld(false)} onFocus={() => setHeld(true)} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} role={intent === "negative" ? "alert" : "status"} style={style}>
      {intent === "neutral" ? null : <Icon name={INTENT_ICONS[intent]} />}
      <span>{text}</span>
      {actionLabel ? <button className="rv-toast-action" onClick={() => { onAction?.(); onClose(); }} type="button">{actionLabel}</button> : null}
      <button aria-label={messages.close} className="rv-input-button" onClick={onClose} type="button"><Icon name="x" size={18} /></button>
    </div>
  );
};

// ToastContext :: Context (ToastMessage -> ())
const ToastContext = createContext(() => undefined);

// ToasterProps :: {
//   -- Gives the function that shows a message to code outside React, for example a store.
//   onReady :: ((ToastMessage -> ()) -> ()) | Undefined,
//   children :: Node | Undefined
// }

// Holds the messages. Put it inside `ReversProvider`, around the app.
// Toaster :: ToasterProps -> ReactElement
export const Toaster = ({ onReady, children }) => {
  const [items, setItems] = useState([]);
  const next = useRef(0);
  const show = useCallback(message => {
    next.current += 1;
    const key = next.current;
    setItems(now => now.concat({ key, message }).slice(-4));
  }, []);
  const ready = useRef(onReady);
  useEffect(() => ready.current?.(show), [show]);
  return (
    <ToastContext.Provider value={show}>
      {children}
      <Portal>
        <div className="rv-toaster">
          {items.map(i => <Toast key={i.key} message={i.message} onClose={() => setItems(now => now.filter(x => x.key !== i.key))} />)}
        </div>
      </Portal>
    </ToastContext.Provider>
  );
};

// `const toast = useToast(); toast({ text: "Saved", intent: "positive" })`
// useToast :: () -> ToastMessage -> ()
export const useToast = () => useContext(ToastContext);
