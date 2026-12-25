import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";

// Clockwise, from the top.
// DART_SEGMENTS :: [Number]
export const DART_SEGMENTS = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

// DartRing :: "bull" | "outerBull" | "single" | "treble" | "double" | "miss"

// A dart, from -1 to 1 seen from the centre: 1 is the outside of the doubles, y goes down.
// Dart :: {
//   x :: Number,
//   y :: Number,
//   side :: Side,
//   label :: String | Undefined
// }

// DartboardProps :: {
//   ...BaseProps,
//   label :: String,
//   darts :: [Dart]
// }

// The rings, as a part of the outside of the doubles (170 mm).
const RINGS = { double: 162 / 170, trebleOut: 107 / 170, trebleIn: 99 / 170, outerBull: 16 / 170, bull: 6.35 / 170 };
// MIDDLE :: Object String Number
const MIDDLE = { bull: 0, outerBull: 11 / 170, single: 134 / 170, treble: 103 / 170, double: 166 / 170, miss: 1.06 };

// The centre of a bed, for a source that only knows "T20".
// dartPlace :: (Number, DartRing) -> { x :: Number, y :: Number }
export const dartPlace = (segment, ring) => {
  const angle = Math.max(0, DART_SEGMENTS.indexOf(segment)) * (Math.PI / 10);
  return { x: Math.sin(angle) * MIDDLE[ring], y: -Math.cos(angle) * MIDDLE[ring] };
};

const R = 100;
// wedge :: Number -> String
const wedge = index => {
  // point :: (Number, Number) -> String
  const point = (turn, r) => `${(Math.sin(turn) * r).toFixed(2)} ${(-Math.cos(turn) * r).toFixed(2)}`;
  const [a, b] = [(index - 0.5) * (Math.PI / 10), (index + 0.5) * (Math.PI / 10)];
  const inner = RINGS.outerBull * R;
  return `M${point(a, inner)}L${point(a, R)}A${R} ${R} 0 0 1 ${point(b, R)}L${point(b, inner)}A${inner} ${inner} 0 0 0 ${point(a, inner)}Z`;
};

// Every dart in its place.
// Dartboard :: DartboardProps -> ReactElement
export const Dartboard = ({ label, darts, className, id, style }) => (
  <svg aria-label={label} className={cx("rv-dartboard", className)} id={id} role="img" style={style} viewBox="-124 -124 248 248">
    {DART_SEGMENTS.map((s, i) => <path className={i % 2 === 0 ? "rv-wedge is-light" : "rv-wedge"} d={wedge(i)} key={s} />)}
    <g className="rv-field-lines">
      {[1, RINGS.double, RINGS.trebleOut, RINGS.trebleIn, RINGS.outerBull, RINGS.bull].map(r => <circle key={r} r={r * R} />)}
    </g>
    {DART_SEGMENTS.map((s, i) => <text dy="0.35em" key={s} textAnchor="middle" x={Math.sin(i * Math.PI / 10) * 112} y={-Math.cos(i * Math.PI / 10) * 112}>{s}</text>)}
    {darts.map((d, i) => <circle className={`rv-spot is-${d.side}`} cx={d.x * R} cy={d.y * R} key={i} r={2.3}>{d.label ? <title>{d.label}</title> : null}</circle>)}
  </svg>
);

// Leg :: {
//   -- Left out: the leg is still going on.
//   winner :: Side | Undefined,
//   -- To the right, for example "16 darts".
//   text :: String | Undefined,
//   -- Won while the other one threw first.
//   isBreak :: Boolean | Undefined
// }

// LegListProps :: {
//   ...BaseProps,
//   -- The names of the two players.
//   names :: [String, String],
//   legs :: [Leg],
//   -- For example "Leg" or "Frame".
//   legLabel :: String | Undefined
// }

// Who won which leg.
// LegList :: LegListProps -> ReactElement
export const LegList = ({ names, legs, legLabel = "Leg", className, id, style }) => {
  const { messages } = useRevers();
  return (
    <ol className={cx("rv-legs", className)} id={id} style={style}>
      {legs.map((l, i) => (
        <li key={i}>
          <span>{legLabel} {i + 1}</span>
          <strong className={l.winner ? `is-${l.winner}` : undefined}>{l.winner === undefined ? messages.inProgress : names[l.winner === "first" ? 0 : 1]}</strong>
          <span className="rv-leg-note">{l.isBreak ? messages.againstThrow : null}</span>
          <strong>{l.text}</strong>
        </li>
      ))}
    </ol>
  );
};
