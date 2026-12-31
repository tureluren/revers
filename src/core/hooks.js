import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

// Narrower than this is a phone, narrower than the second a tablet.
export const BREAKPOINTS = { phone: 768, tablet: 1025 };

// canMatch :: () -> Boolean
const canMatch = () => typeof window !== "undefined" && typeof window.matchMedia === "function";

// useBelow :: Number -> Boolean
const useBelow = width => {
  const query = `(max-width: ${width - 1}px)`;
  const subscribe = useCallback(notify => {
    if (!canMatch()) return () => undefined;
    const media = window.matchMedia(query);
    media.addEventListener?.("change", notify);
    return () => media.removeEventListener?.("change", notify);
  }, [query]);
  return useSyncExternalStore(subscribe, () => canMatch() && window.matchMedia(query).matches, () => false);
};

// The kind of screen, and it follows a resize.
// useBreakpoint :: () -> Breakpoint
export const useBreakpoint = () => {
  const phone = useBelow(BREAKPOINTS.phone);
  const tablet = useBelow(BREAKPOINTS.tablet);
  return phone ? "phone" : tablet ? "tablet" : "desktop";
};

// The time in milliseconds, again every so many: for a clock that runs along.
// useNow :: Number -> Number
export const useNow = every => {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), every);
    return () => clearInterval(timer);
  }, [every]);
  return now;
};

// The width of an element, for charts that draw in real pixels.
// useWidth :: Number -> [{ current :: Element | Null }, Number]
export const useWidth = initial => {
  const ref = useRef(null);
  const [width, setWidth] = useState(initial);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const measure = () => {
      const now = element.clientWidth;
      if (now > 0) setWidth(now);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
};

// True while the content is wider than the element: then the keyboard has to be able to scroll it.
// useOverflows :: () -> [{ current :: Element | Null }, Boolean]
export const useOverflows = () => {
  const ref = useRef(null);
  const [overflows, setOverflows] = useState(false);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(() => setOverflows(element.scrollWidth > element.clientWidth));
    observer.observe(element);
    if (element.firstElementChild) observer.observe(element.firstElementChild);
    return () => observer.disconnect();
  }, []);
  return [ref, overflows];
};

// A value that the parent may control; without a value the component keeps it.
// useControlled :: (a | Undefined, a, (a -> ()) | Undefined) -> [a, a -> ()]
export const useControlled = (value, initial, onChange) => {
  const [own, setOwn] = useState(initial);
  // set :: a -> ()
  const set = next => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };
  return [value === undefined ? own : value, set];
};

// Calls back on a press outside the elements or on Escape.
// useDismiss :: (Boolean, [{ current :: Element | Null }], () -> ()) -> ()
export const useDismiss = (open, refs, onDismiss) => {
  const latest = useRef({ refs, onDismiss });
  useEffect(() => {
    latest.current = { refs, onDismiss };
  });
  useEffect(() => {
    if (!open) return undefined;
    // press :: PointerEvent -> ()
    const press = event => {
      const inside = latest.current.refs.some(r => r.current?.contains(event.target));
      if (!inside) latest.current.onDismiss();
    };
    // key :: KeyboardEvent -> ()
    const key = event => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      latest.current.onDismiss();
    };
    document.addEventListener("pointerdown", press);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
};

// Placement :: "top" | "bottom" | "bottom-start" | "bottom-end"

const GAP = 8;

// Before it is measured.
// UNPLACED :: Style
const UNPLACED = { position: "fixed", top: 0, left: 0, visibility: "hidden" };

// Places a floating element next to its anchor and keeps it inside the window.
// Its stylesheet gets the width of the anchor as `--rv-anchor-width`.
// useFloating :: (Boolean, { current :: Element | Null }, { current :: Element | Null }, Placement) -> Style
export const useFloating = (open, anchor, floating, placement) => {
  const [style, setStyle] = useState(UNPLACED);
  useLayoutEffect(() => {
    if (!open) return undefined;
    const place = () => {
      const a = anchor.current?.getBoundingClientRect();
      const f = floating.current?.getBoundingClientRect();
      if (!a || !f) return;
      const above = a.top - f.height - GAP;
      const below = a.bottom + GAP;
      const fitsAbove = above >= GAP;
      const fitsBelow = below + f.height <= window.innerHeight - GAP;
      const top = placement === "top" ? (fitsAbove || !fitsBelow ? above : below) : (fitsBelow || !fitsAbove ? below : above);
      const left = placement === "bottom-start" ? a.left : placement === "bottom-end" ? a.right - f.width : a.left + a.width / 2 - f.width / 2;
      setStyle({
        "--rv-anchor-width": a.width + "px",
        position: "fixed",
        top: Math.max(GAP, Math.min(top, window.innerHeight - f.height - GAP)),
        left: Math.max(GAP, Math.min(left, window.innerWidth - f.width - GAP))
      });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    const sizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
    if (anchor.current) sizes?.observe(anchor.current);
    if (floating.current) sizes?.observe(floating.current);
    return () => {
      sizes?.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, anchor, floating, placement]);
  return style;
};

// lift :: Any -> ()
const lift = element => {
  if (typeof element?.showPopover !== "function") return;
  element.setAttribute("popover", "manual");
  element.showPopover();
};

// Lifts an open element above the whole page, so no box around it can cut it off.
// It keeps its place in the document. Without browser support nothing changes.
// useTopLayer :: (Boolean, { current :: Element | Null }) -> ()
export const useTopLayer = (open, ref) => {
  useLayoutEffect(() => {
    if (open) lift(ref.current);
    return undefined;
  }, [open, ref]);
};

// Calls back when the element comes near the visible part of the page.
// useNearEnd :: (Boolean, () -> ()) -> { current :: Element | Null }
export const useNearEnd = (active, onNear) => {
  const ref = useRef(null);
  const latest = useRef(onNear);
  useEffect(() => {
    latest.current = onNear;
  });
  useEffect(() => {
    if (!active || !ref.current || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) latest.current();
    }, { rootMargin: "50% 0px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [active]);
  return ref;
};
