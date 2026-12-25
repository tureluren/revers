import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";
import { useNumber } from "../core/provider.jsx";
// ::types ./formation.js

// A player on the field. The second side is turned around by the field itself.
// PitchPlayer :: {
//   id :: String,
//   name :: String,
//   number :: String | Undefined,
//   side :: Side,
//   x :: Number,
//   y :: Number,
//   -- Small at the top right, for example a rating.
//   badge :: String | Undefined,
//   -- Small at the top left: ⚽, a card. Say it in `description` as well.
//   marks :: [PitchMark] | Undefined,
//   -- For screen readers, after the name.
//   description :: String | Undefined
// }

// PitchMark :: "goal" | "yellow" | "red" | "off" | "captain"

// An attempt on goal. `x` and `y` are seen from the side that shoots.
// PitchShot :: {
//   id :: String,
//   side :: Side,
//   x :: Number,
//   y :: Number,
//   -- From 0 to 1, for example the expected goals. The circle grows with it.
//   value :: Number,
//   scored :: Boolean | Undefined,
//   label :: String
// }

// PitchLayout :: "auto" | "landscape" | "portrait"

// PitchProps :: {
//   ...BaseProps,
//   label :: String,
//   players :: [PitchPlayer] | Undefined,
//   shots :: [PitchShot] | Undefined,
//   -- `auto` stands up when there is little room, and always for one half.
//   layout :: PitchLayout | Undefined,
//   -- Only one half, for one team: x from 0 to 100 then covers that half.
//   half :: Boolean | Undefined,
//   selected :: String | Undefined,
//   onSelect :: (String -> ()) | Undefined
// }

const LENGTH = 105;
const BREADTH = 68;
// Fields differ in length. Standing up on a phone the longest one leaves room for every line.
const LENGTH_UPRIGHT = 130;
const HALF_UPRIGHT = 66;
const WIDEST_UPRIGHT = 720;

// From the view of a side to the drawing in metres: the first plays to the right.
// placeOnPitch :: (FieldPlace, Side, Number | Undefined) -> FieldPlace
export const placeOnPitch = (place, side, length = LENGTH) => {
  const x = (place.x / 100) * length;
  const y = (place.y / 100) * BREADTH;
  return side === "first" ? { x, y } : { x: length - x, y: BREADTH - y };
};

// A field with a line-up or with attempts.
// Pitch :: PitchProps -> ReactElement
export const Pitch = ({ label, players = [], shots = [], layout = "auto", half, selected, onSelect, className, id, style }) => {
  const number = useNumber();
  const [ref, room] = useWidth(720);
  const upright = layout === "portrait" || (layout === "auto" && (half || room < 560));
  const width = upright ? Math.min(room, WIDEST_UPRIGHT) : room;
  const long = half ? (upright ? HALF_UPRIGHT : LENGTH / 2) : (upright ? LENGTH_UPRIGHT : LENGTH);
  const across = upright ? BREADTH : long;
  const down = upright ? long : BREADTH;
  const unit = Math.max(1, (width - 4) / across);
  const height = down * unit + 4;
  // Standing up, the first side plays to the top.
  // at :: FieldPlace -> { x :: Number, y :: Number }
  const at = p => (upright ? { x: p.y * unit + 2, y: (long - p.x) * unit + 2 } : { x: p.x * unit + 2, y: p.y * unit + 2 });
  // box :: (Number, Number, Number, Number) -> { x :: Number, y :: Number, width :: Number, height :: Number }
  const box = (x, y, w, h) => {
    const a = at({ x, y });
    const b = at({ x: x + w, y: y + h });
    return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(a.x - b.x), height: Math.abs(a.y - b.y) };
  };
  const centre = at({ x: long / 2, y: BREADTH / 2 });
  const lineA = at({ x: long / 2, y: 0 });
  const lineB = at({ x: long / 2, y: BREADTH });
  // The part of the circle around the penalty spot that is outside the box.
  // arc :: (Number, Number) -> String
  const arc = (spot, edge) => {
    const reach = Math.sqrt(9.15 ** 2 - (edge - spot) ** 2);
    const a = at({ x: edge, y: BREADTH / 2 - reach });
    const b = at({ x: edge, y: BREADTH / 2 + reach });
    const turn = edge > spot ? 1 : 0;
    return `M${a.x} ${a.y}A${9.15 * unit} ${9.15 * unit} 0 0 ${turn} ${b.x} ${b.y}`;
  };
  const radius = Math.max(13, Math.min(20, width / (upright ? 24 : 42)));
  // place :: PitchPlayer | PitchShot -> { x :: Number, y :: Number }
  const place = p => at(half ? { x: (p.x / 100) * long, y: (p.y / 100) * BREADTH } : placeOnPitch({ x: p.x, y: p.y }, p.side, long));
  // A goalkeeper stands close to the line, but his name and rating stay on the field.
  // inside :: (Number, Number, Number, Number) -> Number
  const inside = (value, before, after, size) => Math.min(Math.max(value, before), Math.max(before, size - after));
  // press :: String -> { role :: String, tabIndex :: Number, onClick :: () -> (), onKeyDown :: KeyboardEvent -> () } | { role :: String, tabIndex :: Undefined, onClick :: Undefined, onKeyDown :: Undefined }
  const press = itemId => (onSelect ? {
    role: "button",
    tabIndex: 0,
    onClick: () => onSelect(itemId),
    onKeyDown: e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      onSelect(itemId);
    }
  } : { role: "img" });

  return (
    <div className={cx("rv-pitch", className)} id={id} style={style}>
      {/* Measured inside the edge of grass around the field. */}
      <div ref={ref}>
        <svg aria-label={label} height={height} role="group" width={width}>
          <g aria-hidden className="rv-field-lines">
            <rect {...box(0, 0, long, BREADTH)} />
            <rect {...box(0, 13.84, 16.5, 40.32)} />
            <rect {...box(0, 24.84, 5.5, 18.32)} />
            <path d={arc(11, 16.5)} />
            {half ? null : (
              <>
                <line x1={lineA.x} x2={lineB.x} y1={lineA.y} y2={lineB.y} />
                <circle cx={centre.x} cy={centre.y} r={9.15 * unit} />
                <rect {...box(long - 16.5, 13.84, 16.5, 40.32)} />
                <rect {...box(long - 5.5, 24.84, 5.5, 18.32)} />
                <path d={arc(long - 11, long - 16.5)} />
              </>
            )}
          </g>
          {shots.map(s => {
            const p = place(s);
            return (
              <circle {...press(s.id)} aria-label={`${s.label}, ${number(s.value, { digits: 2 })}`} className={cx("rv-shot", `is-${s.side}`, s.scored && "is-scored", s.id === selected && "is-selected")} cx={p.x} cy={p.y} key={s.id} r={4 + Math.sqrt(Math.max(0, s.value)) * radius}>
                <title>{`${s.label} (${number(s.value, { digits: 2 })})`}</title>
              </circle>
            );
          })}
          {players.map(p => {
            const spot = place(p);
            const marks = p.marks ?? [];
            const name = shortName(p.name, width < 1200 ? 10 : 14);
            const reach = name.length * 4.2 + 6;
            const c = { x: inside(spot.x, radius + 3 + marks.length * 15, radius + 26, width), y: inside(spot.y, radius + 13, radius + 25, height) };
            return (
              <g {...press(p.id)} aria-label={[p.number, p.name, p.description].filter(Boolean).join(" ")} className={cx("rv-player", `is-${p.side}`, p.id === selected && "is-selected", onSelect && "is-clickable")} key={p.id} transform={`translate(${c.x} ${c.y})`}>
                {p.description ? <title>{`${p.name}: ${p.description}`}</title> : null}
                <circle className="rv-player-dot" r={radius} />
                <text className="rv-player-number" dy="0.35em" textAnchor="middle">{p.number}</text>
                <text className="rv-player-name" textAnchor="middle" x={inside(c.x, reach, reach, width) - c.x} y={radius + 17}>{name}</text>
                {p.badge ? <g transform={`translate(${radius} ${-radius})`}><rect className="rv-player-badge" height={19} rx={6} width={32} x={-9} y={-9} /><text className="rv-player-badge-text" textAnchor="middle" x={7} y={5}>{p.badge}</text></g> : null}
                {marks.map((m, i) => <g key={i} transform={`translate(${-radius + 1 - i * 15} ${-radius + 3})`}><Mark mark={m} /></g>)}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// On the field there is room for the last name only.
// shortName :: (String, Number) -> String
export const shortName = (name, room) => {
  if (name.length <= room) return name;
  const words = name.split(" ");
  const last = words.slice(1).join(" ") || name;
  if (last.length <= room) return last;
  const final = words[words.length - 1] ?? last;
  return final.length <= room ? final : final.slice(0, room - 1) + "…";
};

// Mark :: { mark :: PitchMark } -> ReactElement
const Mark = ({ mark }) => {
  if (mark === "goal") return <circle className="rv-mark-goal" r={5.5} />;
  if (mark === "captain") return <><circle className="rv-mark-disc" r={7} /><text className="rv-mark-captain" dy="0.36em" textAnchor="middle">C</text></>;
  if (mark === "off") return <path className="rv-mark-off" d="M-5 -3H5L0 5Z" />;
  return <rect className={`rv-mark-${mark}`} height={12} rx={1.5} width={8} x={-4} y={-6} />;
};
