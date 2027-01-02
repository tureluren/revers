import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// A piece of a bar.
// MirrorPart :: {
//   value :: Number,
//   -- On the bar; needs some room.
//   text :: String | Undefined,
//   -- What it is, for screen readers and on hover.
//   label :: String | Undefined
// }

// MirrorHalf :: {
//   -- Counted from the middle; the second part is darker.
//   parts :: [MirrorPart],
//   -- Above the bar, at the outside.
//   title :: Node | Undefined,
//   -- Small, after the title.
//   note :: Node | Undefined,
//   -- A full bar, for example the record. Left out: `high`.
//   of :: Number | Undefined
// }

// MirrorItem :: {
//   key :: String,
//   -- In the middle.
//   label :: Node | Undefined,
//   first :: MirrorHalf | Null,
//   second :: MirrorHalf | Null
// }

// MirrorBarsProps :: {
//   ...BaseProps,
//   -- What it shows, for screen readers.
//   label :: String,
//   items :: [MirrorItem],
//   -- A full bar on both sides. Left out: the highest in the list.
//   high :: Number | Undefined,
//   size :: "small" | "large" | Undefined
// }

// sumOf :: MirrorHalf -> Number
const sumOf = half => half.parts.reduce((sum, p) => sum + p.value, 0);

// Two parties back to back: a bar to the left and one to the right, on the same scale.
// MirrorBars :: MirrorBarsProps -> ReactElement
export const MirrorBars = ({ label, items, high, size = "small", className, id, style }) => {
  const number = useNumber();
  const halves = items.flatMap(i => [i.first, i.second]).filter(h => h !== null);
  const full = high ?? Math.max(1, ...halves.map(sumOf));
  // half :: (MirrorHalf | Null, Side) -> ReactElement
  const half = (h, side) => (h === null ? <span className={`rv-mirror-half is-${side}`} /> : (
    <span className={`rv-mirror-half is-${side}`}>
      <span className="rv-mirror-words"><strong>{h.title ?? number(sumOf(h))}</strong>{h.note ? <small>{h.note}</small> : null}</span>
      <span className="rv-mirror-track">
        {h.parts.filter(p => p.value > 0).map((p, i) => (
          <span key={i} style={{ width: `${Math.min(100, (100 * p.value) / Math.max(1e-9, h.of ?? full))}%` }} title={p.label ? `${p.label}: ${number(p.value)}` : undefined}>
            {p.label ? <span className="rv-sr">{p.label}: </span> : null}{p.text ?? <span className="rv-sr">{number(p.value)}</span>}
          </span>
        ))}
      </span>
    </span>
  ));
  return (
    <ul aria-label={label} className={cx("rv-mirror", size === "large" && "is-large", className)} id={id} style={style}>
      {items.map(i => (
        <li className={i.label ? "has-label" : undefined} key={i.key}>
          {half(i.first, "first")}
          {i.label ? <span className="rv-mirror-label">{i.label}</span> : null}
          {half(i.second, "second")}
        </li>
      ))}
    </ul>
  );
};
