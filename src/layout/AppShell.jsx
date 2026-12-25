import { useEffect, useRef } from "react";
import { useBreakpoint, useControlled } from "../core/hooks.js";
import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { IconButton } from "../controls/IconButton.jsx";

// AppShellProps :: {
//   ...BaseProps,
//   -- Usually a `SideMenu`. On a small screen it opens over the page.
//   menu :: Node,
//   -- In the bar on a small screen, next to the menu button.
//   brand :: Node | Undefined,
//   -- A dot on the menu button: something inside asks for attention.
//   attention :: Boolean | Undefined,
//   menuOpen :: Boolean | Undefined,
//   onMenuOpenChange :: (Boolean -> ()) | Undefined,
//   children :: Node | Undefined
// }

// The frame of an app: the menu on the left, the page next to it.
// AppShell :: AppShellProps -> ReactElement
export const AppShell = ({ menu, brand, attention, menuOpen, onMenuOpenChange, children, className, id, style }) => {
  const { messages } = useRevers();
  const narrow = useBreakpoint() !== "desktop";
  const [open, setOpen] = useControlled(menuOpen, false, onMenuOpenChange);
  const drawer = useRef(null);

  useEffect(() => {
    const element = drawer.current;
    if (!element) return;
    if (open && !element.open) {
      if (element.showModal) element.showModal();
      else element.setAttribute("open", "");
    }
    if (!open && element.open) {
      if (element.close) element.close();
      else element.removeAttribute("open");
    }
  }, [open, narrow]);

  // A choice in the menu closes it.
  // closeAfterChoice :: Element -> ()
  const closeAfterChoice = target => {
    if (target instanceof Element && (target === drawer.current || target.closest("a, [data-rv-closes]"))) setOpen(false);
  };

  return (
    <div className={cx("rv-shell", className)} id={id} style={style}>
      {narrow ? (
        <>
          <header className="rv-surface rv-on-lists rv-shell-bar">
            <span className="rv-shell-button">
              <IconButton icon="menu" label={messages.openMenu} onClick={() => setOpen(true)} />
              {attention ? <span className="rv-shell-dot" /> : null}
            </span>
            {brand}
          </header>
          <dialog aria-label={messages.openMenu} className="rv-shell-drawer" onClick={e => closeAfterChoice(e.target)} onClose={() => setOpen(false)} ref={drawer}>
            {open ? menu : null}
          </dialog>
        </>
      ) : <aside className="rv-shell-side">{menu}</aside>}
      <main className="rv-shell-main">{children}</main>
    </div>
  );
};
