import { useEffect, useRef } from "react";
import { cx } from "../core/cx.js";

// LogViewProps :: {
//   ...BaseProps,
//   label :: String,
//   text :: String,
//   -- Stays at the last line while text comes in, unless someone scrolled up.
//   follow :: Boolean | Undefined,
//   maxHeight :: Number | Undefined
// }

// The output of a program.
// LogView :: LogViewProps -> ReactElement
export const LogView = ({ label, text, follow = false, maxHeight = 420, className, id, style }) => {
  const ref = useRef(null);
  const atEnd = useRef(true);
  useEffect(() => {
    if (follow && atEnd.current && ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [text, follow]);
  return (
    <pre
      aria-label={label}
      className={cx("rv-log", className)}
      id={id}
      onScroll={e => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
        atEnd.current = scrollHeight - scrollTop - clientHeight < 24;
      }}
      ref={ref}
      role="log"
      style={{ maxHeight, ...style }}
      tabIndex={0}
    >
      {text}
    </pre>
  );
};
