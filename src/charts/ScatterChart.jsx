import { useState } from "react";
import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";
import { useNumber } from "../core/provider.jsx";
import { Readout } from "./Readout.jsx";
import { extent, niceDomain, scale, ticksOf } from "./scale.js";

// ScatterPoint :: {
//   id :: String,
//   label :: String,
//   x :: Number,
//   y :: Number,
//   -- One of the parties it is about: large, in its colour, with its name.
//   side :: Side | Undefined
// }

// ScatterChartProps :: {
//   ...BaseProps,
//   -- What the chart shows, for screen readers.
//   label :: String,
//   points :: [ScatterPoint],
//   xLabel :: String,
//   yLabel :: String,
//   -- What the left and the right edge mean, for example "Defensive" and "Attacking".
//   ends :: [String, String] | Undefined,
//   -- A line at this x, for example the average.
//   middle :: Number | Undefined,
//   height :: Number | Undefined,
//   formatX :: (Number -> String) | Undefined,
//   formatY :: (Number -> String) | Undefined
// }

// Two numbers of many things against each other, with the parties it is about in colour.
// ScatterChart :: ScatterChartProps -> ReactElement
export const ScatterChart = ({ label, points, xLabel, yLabel, ends, middle, height = 320, formatX, formatY, className, id, style }) => {
  const number = useNumber();
  const [ref, width] = useWidth(480);
  const [active, setActive] = useState(null);
  const sayX = formatX ?? (x => number(x));
  const sayY = formatY ?? (y => number(y));
  const spanX = niceDomain(extent(points.map(p => p.x).concat(middle === undefined ? [] : [middle])), 6);
  const spanY = niceDomain(extent(points.map(p => p.y)), 5);
  const yTicks = ticksOf(spanY, 5);
  const left = Math.max(...yTicks.map(t => sayY(t).length), 2) * 9 + 14;
  const bottom = height - 34;
  const toX = scale(spanX, [left + 12, Math.max(left + 60, width - 14)]);
  const toY = scale(spanY, [bottom - 10, 14]);
  const xTicks = ticksOf(spanX, Math.max(2, Math.floor(width / 90)));
  // The parties last, so that they lie on top; the keyboard goes from left to right.
  const drawn = points.slice().sort((a, b) => Number(a.side !== undefined) - Number(b.side !== undefined));
  const order = points.slice().sort((a, b) => a.x - b.x);
  const shown = active === null ? undefined : points.find(p => p.id === active);

  // onPointerMove :: PointerEvent -> ()
  const onPointerMove = event => {
    const box = event.currentTarget.getBoundingClientRect();
    const [x, y] = [event.clientX - box.left, event.clientY - box.top];
    // found :: { id :: String | Null, far :: Number }
    const found = points.reduce((best, p) => {
      const far = Math.hypot(toX(p.x) - x, toY(p.y) - y);
      return far < best.far ? { id: p.id, far } : best;
    }, { id: null, far: 28 });
    setActive(found.id);
  };
  // onKeyDown :: KeyboardEvent -> ()
  const onKeyDown = event => {
    const now = order.findIndex(p => p.id === active);
    const next = { ArrowLeft: now < 0 ? order.length - 1 : now - 1, ArrowRight: now + 1, Home: 0, End: order.length - 1 }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      setActive(order[Math.max(0, Math.min(order.length - 1, next))]?.id ?? null);
    } else if (event.key === "Escape") setActive(null);
  };
  const words = shown === undefined ? "" : `${shown.label}: ${yLabel} ${sayY(shown.y)}, ${xLabel} ${sayX(shown.x)}`;
  return (
    <figure className={cx("rv-chart", "rv-scatter", className)} id={id} style={style}>
      <div className="rv-chart-frame" ref={ref}>
        <svg aria-label={label} height={height} onBlur={() => setActive(null)} onKeyDown={onKeyDown} onPointerDown={onPointerMove} onPointerLeave={() => setActive(null)} onPointerMove={onPointerMove} role="img" tabIndex={0} width={width}>
          {yTicks.map(t => <g key={t}><line className="rv-gridline" x1={left} x2={width} y1={toY(t)} y2={toY(t)} /><text textAnchor="end" x={left - 8} y={toY(t) + 5}>{sayY(t)}</text></g>)}
          {xTicks.map(t => <text key={t} textAnchor="middle" x={toX(t)} y={height - 8}>{sayX(t)}</text>)}
          {middle === undefined ? null : <line className="rv-markline" x1={toX(middle)} x2={toX(middle)} y1={8} y2={bottom} />}
          {drawn.map(p => <circle className={cx("rv-scatter-point", p.side && `is-${p.side}`, p.id === active && "is-active")} cx={toX(p.x)} cy={toY(p.y)} key={p.id} r={p.side ? 9 : 5} />)}
          {drawn.filter(p => p.side).map(p => {
            const x = toX(p.x);
            const end = x > width * 0.6;
            return <text className="rv-scatter-name" key={p.id} textAnchor={end ? "end" : "start"} x={x + (end ? -14 : 14)} y={toY(p.y) + 5}>{p.label}</text>;
          })}
        </svg>
        {shown === undefined ? null : (
          <Readout from={toX(shown.x) - 6} to={toX(shown.x) + 6} width={width}>
            <div><strong style={{ margin: 0, padding: 0 }}>{shown.label}</strong></div>
            <div>{yLabel}<strong>{sayY(shown.y)}</strong></div>
            <div>{xLabel}<strong>{sayX(shown.x)}</strong></div>
          </Readout>
        )}
        <div aria-live="polite" className="rv-sr">{words}</div>
      </div>
      <figcaption className="rv-scatter-ends"><span>{ends ? "← " + ends[0] : null}</span><span>{xLabel}</span><span>{ends ? ends[1] + " →" : null}</span></figcaption>
    </figure>
  );
};
