import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// HeatRow :: {
//   key :: String,
//   label :: Node,
//   -- A number per column, in the order of the columns.
//   values :: [Number],
//   -- The column where it is now, with an outline.
//   marked :: Number | Undefined,
//   side :: Side | Undefined
// }

// HeatGridProps :: {
//   ...BaseProps,
//   -- What it shows, for screen readers.
//   label :: String,
//   columns :: [String],
//   rows :: [HeatRow],
//   -- Above the names.
//   corner :: String | Undefined,
//   format :: (Number -> String) | Undefined,
//   -- Values below this stay empty.
//   smallest :: Number | Undefined
// }

// Rows against columns, where a stronger colour is a higher number.
// HeatGrid :: HeatGridProps -> ReactElement
export const HeatGrid = ({ label, columns, rows, corner, format, smallest = 0, className, id, style }) => {
  const number = useNumber();
  const say = format ?? (x => number(x));
  const highest = Math.max(1e-9, ...rows.flatMap(r => r.values));
  // shadeOf :: (Number, Side) -> Style
  const shadeOf = (value, side) => {
    const share = Math.sqrt(value / highest);
    const strong = share >= 0.6;
    return { background: `color-mix(in oklab, var(--rv-${side}) ${Math.round(strong ? 62 + (share - 0.6) * 95 : 4 + share * 46)}%, var(--rv-soft))`, color: strong ? "var(--rv-ink)" : undefined };
  };
  return (
    <div className={cx("rv-heat", className)} id={id} style={style}>
      <table aria-label={label}>
        <thead><tr><th scope="col">{corner}</th>{columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {rows.map(r => (
            <tr className={r.side ? `is-${r.side}` : undefined} key={r.key}>
              <th scope="row">{r.label}</th>
              {r.values.map((v, i) => <td className={r.marked === i ? "is-marked" : undefined} key={i} style={v > smallest ? shadeOf(v, r.side ?? "first") : undefined}>{v > smallest ? say(v) : ""}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
