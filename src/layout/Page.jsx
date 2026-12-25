import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { cx } from "../core/cx.js";
import { useBreakpoint } from "../core/hooks.js";
import { useRevers } from "../core/provider.jsx";

// BarContext :: Context (Number -> ())
const BarContext = createContext(() => undefined);

// Tells the page how high the bar is that stays in view.
// usePageBar :: Boolean -> { current :: Element | Null }
export const usePageBar = sticky => {
  const ref = useRef(null);
  const setHeight = useContext(BarContext);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !sticky) return undefined;
    const measure = () => setHeight(element.offsetHeight);
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(element);
    return () => {
      observer?.disconnect();
      setHeight(0);
    };
  }, [sticky, setHeight]);
  return ref;
};

// Part :: {
//   element :: Element,
//   label :: String
// }

// NO_PARTS :: [Part]
const NO_PARTS = [];
const PartsContext = createContext(NO_PARTS);

// The parts to jump to: only on a phone, on a long page with several titled planes.
// usePageParts :: () -> [Part]
export const usePageParts = () => useContext(PartsContext);

// partsOf :: Element -> [Part]
const partsOf = page => Array.from(page.querySelectorAll(".rv-plane > .rv-plane-head h2")).flatMap(title => {
  const element = title.closest(".rv-plane");
  const label = title.textContent?.trim() ?? "";
  return element && label !== "" && !element.parentElement?.closest(".rv-plane") ? [{ element, label }] : [];
});

// sameParts :: ([Part], [Part]) -> Boolean
const sameParts = (a, b) => a.length === b.length && a.every((part, i) => part.element === b[i]?.element && part.label === b[i]?.label);

// Follows the page while it loads: every plane that comes or goes changes its height.
// useParts :: Boolean -> [{ current :: Element | Null }, [Part]]
const useParts = active => {
  const ref = useRef(null);
  const [parts, setParts] = useState(NO_PARTS);
  useLayoutEffect(() => {
    const page = ref.current;
    if (!page || !active || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(() => setParts(before => {
      const found = partsOf(page);
      // Once there, the row stays a bit longer, so that its own height does not make it come and go.
      const long = page.offsetHeight > window.innerHeight * (before.length > 0 ? 2 : 2.5);
      const next = long && found.length > 2 ? found : NO_PARTS;
      return sameParts(before, next) ? before : next;
    }));
    observer.observe(page);
    return () => observer.disconnect();
  }, [active]);
  return [ref, active ? parts : NO_PARTS];
};

// The parts of a long page in a row that slides and stays in view.
// JumpRow :: { parts :: [Part] } -> ReactElement
export const JumpRow = ({ parts }) => {
  const { messages } = useRevers();
  const row = useRef(null);
  const [active, setActive] = useState(-1);
  // The last parts share one screen; there the choice counts, not the place.
  const chosen = useRef(null);

  useEffect(() => {
    const follow = () => {
      const line = (row.current?.getBoundingClientRect().bottom ?? 0) + 24;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (!atEnd) chosen.current = null;
      const choice = parts.findIndex(p => p.element === chosen.current);
      setActive(choice >= 0 ? choice : atEnd ? parts.length - 1 : parts.filter(p => p.element.getBoundingClientRect().top <= line).length - 1);
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    return () => window.removeEventListener("scroll", follow);
  }, [parts]);

  // Bring the current part into view, without moving the page.
  useEffect(() => {
    const element = row.current;
    const current = element?.querySelector("[aria-current]");
    if (element && current) element.scrollLeft = current.offsetLeft - (element.clientWidth - current.offsetWidth) / 2;
  }, [active]);

  // jump :: (Part, Number) -> ()
  const jump = ({ element }, index) => {
    element.scrollIntoView({ block: "start" });
    chosen.current = element;
    setActive(index);
    // The keyboard and a screen reader go along.
    element.tabIndex = -1;
    element.focus({ preventScroll: true });
  };

  return (
    <nav aria-label={messages.onThisPage} className="rv-jump" ref={row}>
      {parts.map((part, i) => <button aria-current={i === active ? "true" : undefined} key={`${i} ${part.label}`} onClick={() => jump(part, i)} type="button">{part.label}</button>)}
    </nav>
  );
};

// PageProps :: {
//   ...BaseProps,
//   -- A `PageHeader` and the content.
//   children :: Node | Undefined,
//   -- On a phone a long page gets a row under the `PageHeader` to jump to its titled planes. `false` leaves it out.
//   jump :: Boolean | Undefined
// }

// A screen: the header up to the edges, the content with space around it. The head of a table with `stickyHead` stays right under the header.
// Page :: PageProps -> ReactElement
export const Page = ({ children, jump = true, className, id, style }) => {
  const [ref, parts] = useParts(useBreakpoint() === "phone" && jump);
  const [height, setHeight] = useState(0);
  const variables = useMemo(() => ({ "--rv-table-top": `calc(var(--rv-bar, 0px) + ${height}px)`, ...style }), [height, style]);
  return (
    <BarContext.Provider value={setHeight}>
      <PartsContext.Provider value={parts}>
        <div className={cx("rv-page", className)} id={id} ref={ref} style={variables}>{children}</div>
      </PartsContext.Provider>
    </BarContext.Provider>
  );
};
