import { cx } from "../core/cx.js";
import { extent, scale } from "./scale.js";

// SparklineProps :: {
//   ...BaseProps,
//   -- What it shows, for screen readers.
//   label :: String,
//   values :: [Number],
//   -- The difference that fills the height, at least. Without it a line that hardly moves looks as wild as any other.
//   span :: Number | Undefined,
//   width :: Number | Undefined,
//   height :: Number | Undefined
// }

// A small line for in a table: only the shape, no axes.
// Sparkline :: SparklineProps -> ReactElement
export const Sparkline = ({ label, values, span = 0, width = 120, height = 32, className, id, style }) => {
  const toX = scale([0, Math.max(1, values.length - 1)], [2, width - 2]);
  const [low, high] = extent(values);
  const room = Math.max(0, span - (high - low)) / 2;
  const toY = scale([low - room, high + room], [height - 3, 3]);
  return (
    <svg aria-label={label} className={cx("rv-spark", className)} height={height} id={id} role="img" style={style} viewBox={`0 0 ${width} ${height}`} width={width}>
      <polyline points={values.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ")} />
    </svg>
  );
};
