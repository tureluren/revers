import { useEffect, useRef, useState } from "react";
import { cx } from "../core/cx.js";
import { useControlled, useWidth } from "../core/hooks.js";
import { useRevers } from "../core/provider.jsx";
import { Button } from "../controls/Button.jsx";
import { Legend } from "./Legend.jsx";
import { scale, ticksOf } from "./scale.js";

// TimelineEvent :: {
//   at :: Number,
//   side :: Side,
//   label :: String,
//   -- A circle for a goal, a square for a card.
//   shape :: "circle" | "square" | Undefined
// }

// The pressure at a moment: above zero is the first party, below the second.
// TimelineValue :: {
//   at :: Number,
//   value :: Number
// }

// TimelineProps :: {
//   ...BaseProps,
//   label :: String,
//   values :: [TimelineValue],
//   events :: [TimelineEvent] | Undefined,
//   -- The start and the end.
//   domain :: [Number, Number],
//   -- Where the handle is.
//   position :: Number | Undefined,
//   defaultPosition :: Number | Undefined,
//   onPositionChange :: (Number -> ()) | Undefined,
//   -- Nothing is known after this moment: the match is still going on.
//   until :: Number | Undefined,
//   ticks :: [Number] | Undefined,
//   format :: (Number -> String) | Undefined,
//   -- What yellow and pink mean.
//   names :: [String, String] | Undefined,
//   -- With a button that plays it.
//   playable :: Boolean | Undefined,
//   height :: Number | Undefined
// }

// The course of a match. Drag the white handle, use the arrow keys, or press play.
// Timeline :: TimelineProps -> ReactElement
export const Timeline = ({ label, values, events = [], domain, position, defaultPosition, onPositionChange, until, ticks, format = at => at + "'", names, playable = true, height = 200, className, id, style }) => {
  const { messages } = useRevers();
  const [ref, width] = useWidth(640);
  const [from, to] = domain;
  const last = until ?? to;
  const [at, setAt] = useControlled(position, defaultPosition ?? last, onPositionChange);
  const [playing, setPlaying] = useState(false);

  const move = useRef({ at, setAt });
  useEffect(() => {
    move.current = { at, setAt };
  });
  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      const next = move.current.at + (to - from) / 180;
      move.current.setAt(Math.min(last, next));
      if (next >= last) setPlaying(false);
    }, 60);
    return () => clearInterval(timer);
  }, [playing, from, to, last]);

  const edge = 14;
  const toX = scale(domain, [edge, width - edge]);
  const shown = ticks ?? ticksOf(domain, Math.max(2, Math.floor(width / 70)));
  const largest = Math.max(1e-9, ...values.map(v => Math.abs(v.value)));
  const half = (height - 40) / 2;
  const middle = half + 8;
  const thick = Math.max(1.5, ((width - 2 * edge) / Math.max(1, values.length)) * 0.62);
  // Two labels that would touch get their own row.
  // rows :: [Number]
  const rows = [];
  const placed = events.slice().sort((a, b) => a.at - b.at).map(e => {
    const size = width < 500 ? 22 : e.label.length * 8.6 + 34;
    const start = Math.min(Math.max(0, toX(e.at) - 8), Math.max(0, width - size));
    let row = rows.findIndex(end => end <= start);
    if (row === -1) row = rows.push(0) - 1;
    rows[row] = start + size;
    return { ...e, start, row };
  });

  return (
    <div className={cx("rv-timeline", className)} id={id} style={style}>
      <div className="rv-timeline-frame" ref={ref}>
        <ul className="rv-timeline-events" style={{ height: rows.length * 28 }}>
          {placed.map((e, i) => (
            <li className={cx(`is-${e.side}`, e.shape === "square" && "is-square", e.at > at && "is-later")} key={i} style={{ left: e.start, top: e.row * 28 }} title={`${e.label} ${format(e.at)}`}>
              <span className={width < 500 ? "rv-sr" : undefined}>{e.label} {format(e.at)}</span>
            </li>
          ))}
        </ul>
        <div className="rv-timeline-plot">
          <svg aria-hidden height={height} width={width}>
            <line className="rv-zeroline" x1={0} x2={width} y1={middle} y2={middle} />
            {values.map((v, i) => {
              const size = (Math.abs(v.value) / largest) * half;
              return <rect className={cx(v.value >= 0 ? "is-first" : "is-second", v.at > at && "is-later")} height={size} key={i} width={thick} x={toX(v.at) - thick / 2} y={v.value >= 0 ? middle - size : middle} />;
            })}
            <line className="rv-handle-line" x1={toX(at)} x2={toX(at)} y1={0} y2={height - 34} />
            <rect className="rv-handle" height={26} rx={8} width={26} x={toX(at) - 13} y={height - 48} />
            {shown.map(t => <text key={t} textAnchor={t === from ? "start" : t === to ? "end" : "middle"} x={t === from ? 0 : t === to ? width : toX(t)} y={height - 4}>{format(t)}</text>)}
          </svg>
          <input aria-label={label} aria-valuetext={format(Math.round(at))} max={to} min={from} onChange={e => { setPlaying(false); setAt(Math.min(last, Number(e.target.value))); }} step={(to - from) / 180} type="range" value={at} />
        </div>
      </div>
      <div className="rv-timeline-foot">
        {playable ? (
          <Button
            icon={playing ? "pause" : "play"}
            onClick={() => {
              if (!playing && at >= last) setAt(from);
              setPlaying(!playing);
            }}
            variant="primary"
          >
            {playing ? messages.pause : messages.play}
          </Button>
        ) : null}
        {names ? <Legend items={[{ label: names[0], color: "var(--rv-first)" }, { label: names[1], color: "var(--rv-second)" }]} /> : null}
      </div>
    </div>
  );
};
