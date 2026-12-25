import { cx } from "../core/cx.js";
import { useNumber, useRevers } from "../core/provider.jsx";

// ProgressProps :: {
//   ...BaseProps,
//   label :: Node,
//   -- From 0 to 1. Left out: it is busy, but nobody knows how far.
//   value :: Number | Undefined,
//   -- Instead of the percentage, for example "3 of 8".
//   text :: String | Undefined,
//   intent :: Intent | Undefined,
//   hideLabel :: Boolean | Undefined
// }

// How far it is.
// Progress :: ProgressProps -> ReactElement
export const Progress = ({ label, value, text, intent = "neutral", hideLabel, className, id, style }) => {
  const number = useNumber();
  const part = value === undefined ? undefined : Math.min(1, Math.max(0, value));
  const said = text ?? (part === undefined ? "" : number(part, { percent: true }));
  return (
    <div className={cx("rv-progress", `is-${intent}`, className)} id={id} style={style}>
      <div className={hideLabel ? "rv-sr" : "rv-progress-words"}><span>{label}</span><strong>{said}</strong></div>
      <div
        aria-label={typeof label === "string" && label ? label : said || undefined}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={part === undefined ? undefined : Math.round(part * 100)}
        aria-valuetext={said || undefined}
        className={cx("rv-track", part === undefined && "is-busy")}
        role="progressbar"
      >
        <span style={{ width: part === undefined ? undefined : part * 100 + "%" }} />
      </div>
    </div>
  );
};

// SpinnerProps :: {
//   ...BaseProps,
//   size :: Number | Undefined,
//   -- Left out: "Loading".
//   label :: String | Undefined
// }

// Busy, for something small. For a whole list, use `Skeleton`.
// Spinner :: SpinnerProps -> ReactElement
export const Spinner = ({ size = 28, label, className, id, style }) => {
  const { messages } = useRevers();
  return <span aria-label={label ?? messages.loading} className={cx("rv-spin", className)} id={id} role="status" style={{ width: size, height: size, ...style }} />;
};

// SkeletonProps :: {
//   ...BaseProps,
//   rows :: Number | Undefined,
//   -- A round shape in front, as for a player or a club.
//   avatar :: Boolean | Undefined
// }

const WIDTHS = [62, 42, 71, 53, 66];

// Keeps the place while a list loads.
// Skeleton :: SkeletonProps -> ReactElement
export const Skeleton = ({ rows = 3, avatar = true, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <div aria-label={messages.loading} className={cx("rv-skeleton", className)} id={id} role="status" style={style}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i}>
          {avatar ? <span className="is-round" /> : null}
          <span style={{ width: WIDTHS[i % WIDTHS.length] + "%" }} />
          <span className="is-end" />
        </div>
      ))}
    </div>
  );
};
