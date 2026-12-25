import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";

// CourtPoint :: {
//   -- From 0 to 100 over the length, from left to right.
//   x :: Number,
//   -- From 0 to 100 over the full width, doubles lines included.
//   y :: Number,
//   side :: Side,
//   label :: String | Undefined
// }

// CourtProps :: {
//   ...BaseProps,
//   label :: String,
//   points :: [CourtPoint]
// }

// A tennis court with where points were won.
// Court :: CourtProps -> ReactElement
export const Court = ({ label, points, className, id, style }) => {
  const [ref, width] = useWidth(420);
  const unit = (width - 4) / 23.77;
  const height = 10.97 * unit + 24;
  // x :: Number -> Number
  const x = m => m * unit + 2;
  // y :: Number -> Number
  const y = m => m * unit + 12;
  // line :: (Number, Number, Number, Number) -> ReactElement
  const line = (x1, y1, x2, y2) => <line x1={x(x1)} x2={x(x2)} y1={y(y1)} y2={y(y2)} />;
  return (
    <div className={cx("rv-court", className)} id={id} style={style}>
      {/* Measured inside the edge around the court. */}
      <div ref={ref}>
        <svg aria-label={label} height={height} role="img" width={width}>
          <g className="rv-field-lines">
            <rect height={10.97 * unit} width={23.77 * unit} x={x(0)} y={y(0)} />
            {line(0, 1.37, 23.77, 1.37)}
            {line(0, 9.6, 23.77, 9.6)}
            {line(5.485, 1.37, 5.485, 9.6)}
            {line(18.285, 1.37, 18.285, 9.6)}
            {line(5.485, 5.485, 18.285, 5.485)}
          </g>
          <line className="rv-net" x1={x(11.885)} x2={x(11.885)} y1={2} y2={height - 2} />
          {points.map((p, i) => <circle className={`rv-spot is-${p.side}`} cx={x((p.x / 100) * 23.77)} cy={y((p.y / 100) * 10.97)} key={i} r={4.5}>{p.label ? <title>{p.label}</title> : null}</circle>)}
        </svg>
      </div>
    </div>
  );
};

// SetGame :: {
//   -- Who won the game.
//   side :: Side,
//   -- Won on the serve of the other one.
//   isBreak :: Boolean | Undefined
// }

// SetItem :: {
//   label :: String,
//   games :: [SetGame],
//   -- Left out: counted from the games.
//   score :: String | Undefined
// }

// SetOverviewProps :: {
//   ...BaseProps,
//   sets :: [SetItem],
//   -- Room for this many games.
//   length :: Number | Undefined
// }

// The games of every set. A wide block is a break.
// SetOverview :: SetOverviewProps -> ReactElement
export const SetOverview = ({ sets, length, className, id, style }) => {
  const slots = length ?? Math.max(10, ...sets.map(s => s.games.length));
  // count :: (SetItem, Side) -> Number
  const count = (s, side) => s.games.filter(g => g.side === side).length;
  return (
    <ul className={cx("rv-sets", className)} id={id} style={style}>
      {sets.map(s => (
        <li key={s.label}>
          <span>{s.label}</span>
          <span aria-hidden className="rv-set-games" style={{ gridTemplateColumns: `repeat(${slots}, 1fr)` }}>
            {s.games.map((g, i) => <i className={cx(`is-${g.side}`, g.isBreak && "is-break")} key={i} />)}
          </span>
          <strong>{s.score ?? `${count(s, "first")}–${count(s, "second")}`}</strong>
        </li>
      ))}
    </ul>
  );
};
