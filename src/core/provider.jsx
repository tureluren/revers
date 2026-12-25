import { createContext, useContext, useMemo, useState } from "react";
import { cx } from "./cx.js";
import { formatNumber } from "./format.js";
import { messagesEn } from "./messages.js";

// ReversSettings :: {
//   -- For numbers: `nl-BE` writes 4.182,7.
//   locale :: String,
//   messages :: Messages,
//   -- The link of your router. Without it, a normal `<a>`.
//   link :: LinkComponent,
//   -- Where dialogs, popovers and toasts are drawn.
//   portal :: Element | Null
// }

// PlainLink :: LinkComponent
const PlainLink = ({ children, ...rest }) => <a {...rest}>{children}</a>;

const Context = createContext({ locale: "en", messages: messagesEn, link: PlainLink, portal: null });

// ReversProviderProps :: {
//   ...BaseProps,
//   theme :: Theme | Undefined,
//   density :: Density | Undefined,
//   locale :: String | Undefined,
//   -- Your own texts, or a ready-made set such as `messagesNl`.
//   messages :: Partial Messages | Undefined,
//   link :: LinkComponent | Undefined,
//   children :: Node | Undefined
// }

// Goes around your app: theme, density, language and the link of your router.
// ReversProvider :: ReversProviderProps -> ReactElement
export const ReversProvider = ({ theme = "light", density = "comfortable", locale = "en", messages, link = PlainLink, children, className, id, style }) => {
  const [portal, setPortal] = useState(null);
  const settings = useMemo(
    () => ({ locale, messages: { ...messagesEn, ...messages }, link, portal }),
    [locale, messages, link, portal]
  );
  return (
    <Context.Provider value={settings}>
      <div className={cx("rv-root", "rv-surface", "rv-on-plain", className)} data-rv-density={density} data-rv-theme={theme} id={id} style={style}>
        {children}
        <div className="rv-portal" ref={setPortal} />
      </div>
    </Context.Provider>
  );
};

// useRevers :: () -> ReversSettings
export const useRevers = () => useContext(Context);

// Formats numbers in the language of the provider.
// useNumber :: () -> (Number | Null | Undefined, NumberFormat | Undefined) -> String
export const useNumber = () => {
  const { locale } = useRevers();
  return (value, format) => formatNumber(value, locale, format);
};
