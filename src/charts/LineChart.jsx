import { useId, useMemo, useState } from "react";
import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";
import { useNumber, useRevers } from "../core/provider.jsx";
import { Readout } from "./Readout.jsx";
import { extent, nearestIndex, niceDomain, scale, ticksOf, timeFormat, timeTicks } from "./scale.js";
import { Legend } from "./Legend.jsx";

// A point on a line. A `null` is a gap; `low` and `high` draw a band around it.
// ChartPoint :: {
//   x :: Number,
//   y :: Number | Null,
//   low :: Number | Undefined,
//   high :: Number | Undefined
// }

// SeriesShape :: "line" | "step" | "dots"

// ChartSeries :: {
//   id :: String,
//   label :: String,
//   points :: [ChartPoint],
//   shape :: SeriesShape | Undefined,
//   -- Fills the space between the line and zero, or the edge when zero is out of view.
//   area :: Boolean | Undefined,
//   dashed :: Boolean | Undefined,
//   -- A dot on every point.
//   marked :: Boolean | Undefined,
//   -- A CSS colour. Left out: yellow, pink and further.
//   color :: String | Undefined
// }

// A straight line with a word, for example the previous close.
// ChartLine :: {
//   axis :: "x" | "y",
//   at :: Number,
//   label :: String | Undefined
// }

// LineChartProps :: {
//   ...BaseProps,
//   -- What the chart shows, for screen readers.
//   label :: String,
//   series :: [ChartSeries],
//   -- With `time`, x is in milliseconds.
//   xScale :: "number" | "time" | Undefined,
//   height :: Number | Undefined,
//   formatX :: (Number -> String) | Undefined,
//   formatY :: (Number -> String) | Undefined,
//   -- The x at the cursor, when there is room for more than on the axis. Left out: `formatX`.
//   formatCursor :: (Number -> String) | Undefined,
//   xDomain :: [Number, Number] | Undefined,
//   yDomain :: [Number, Number] | Undefined,
//   xTicks :: [Number] | Undefined,
//   lines :: [ChartLine] | Undefined,
//   -- The lowest value at the top, for example for places in a table.
//   reversed :: Boolean | Undefined,
//   -- The last value of every line at the right edge.
//   endLabels :: Boolean | Undefined,
//   -- New points keep coming: the last one of every line pulses.
//   live :: Boolean | Undefined,
//   -- Left out: as soon as there are two lines.
//   legend :: Boolean | Undefined,
//   -- A press on the chart, with the x of the nearest point.
//   onSelect :: (Number -> ()) | Undefined
// }

// Place :: {
//   x :: Number,
//   y :: Number
// }

// pathOf :: ([Place | Null], Boolean) -> String
const pathOf = (places, step) => {
  let path = "";
  let open = false;
  let before = 0;
  for (const p of places) {
    if (p === null) {
      open = false;
      continue;
    }
    const x = p.x.toFixed(1);
    const y = p.y.toFixed(1);
    path += !open ? `M${x} ${y}` : step ? `V${before.toFixed(1)}H${x}V${y}` : `L${x} ${y}`;
    before = p.y;
    open = true;
  }
  return path;
};

// The stretches without a gap.
// stretches :: [a | Null] -> [[a]]
const stretches = items => {
  // found :: [[a]]
  const found = [[]];
  for (const item of items) {
    if (item === null) found.push([]);
    else found[found.length - 1]?.push(item);
  }
  return found.filter(s => s.length > 0);
};

// BandPlace :: {
//   x :: Number,
//   low :: Number,
//   high :: Number
// }

// The outline of a band; a step holds its width until the next point.
// bandOf :: ([BandPlace], Boolean) -> String
const bandOf = (places, step) => {
  const edges = step ? places.flatMap((p, i) => (i === 0 ? [p] : [{ ...(places[i - 1] ?? p), x: p.x }, p])) : places;
  // side :: "low" | "high" -> [String]
  const side = key => edges.map(p => `${p.x.toFixed(1)} ${p[key].toFixed(1)}`);
  return `M${side("high").join("L")}L${side("low").reverse().join("L")}Z`;
};

const LINE_HEIGHT = 22;

// Pushes labels apart so that they do not cover each other.
// spread :: ([{ y :: Number, index :: Number }], Number) -> [{ y :: Number, index :: Number }]
const spread = (labels, bottom) => {
  const sorted = labels.slice().sort((a, b) => a.y - b.y);
  sorted.forEach((l, i) => {
    const above = sorted[i - 1];
    if (above && l.y < above.y + LINE_HEIGHT) l.y = above.y + LINE_HEIGHT;
  });
  const over = (sorted[sorted.length - 1]?.y ?? 0) - bottom;
  if (over > 0) sorted.forEach(l => { l.y -= over; });
  return sorted;
};

// Lines over time or over a number, with a cursor for the mouse and the arrow keys.
// LineChart :: LineChartProps -> ReactElement
export const LineChart = ({ label, series, xScale = "number", height = 300, formatX, formatY, formatCursor, xDomain, yDomain, xTicks, lines = [], reversed, endLabels, live, legend, onSelect, className, id, style }) => {
  const { locale } = useRevers();
  const number = useNumber();
  const [ref, width] = useWidth(640);
  const gradient = useId();
  const [cursor, setCursor] = useState(null);

  const drawn = useMemo(() => {
    const all = series.flatMap(s => s.points);
    const xs = Array.from(new Set(all.map(p => p.x))).sort((a, b) => a - b);
    // spanX :: Domain
    const spanX = xDomain ?? extent(xs);
    const values = all.flatMap(p => [p.y, p.low, p.high]).concat(lines.filter(l => l.axis === "y").map(l => l.at));
    // spanY :: Domain
    const spanY = yDomain ?? niceDomain(extent(values), 5);
    return { xs, spanX, spanY };
  }, [series, xDomain, yDomain, lines]);
  const { xs, spanX, spanY } = drawn;

  const sayY = formatY ?? (y => number(y));
  const sayX = formatX ?? (xScale === "time" ? timeFormat(locale, spanX) : x => number(x));
  const sayCursor = formatCursor ?? sayX;
  const yTicks = ticksOf(spanY, Math.max(2, Math.round(height / 64)));
  const longest = Math.max(...yTicks.map(t => sayY(t).length), ...(endLabels ? series.map(s => sayY(s.points[s.points.length - 1]?.y ?? 0).length) : [0]));
  const right = Math.max(40, longest * 9 + 22);
  const top = 12;
  const bottom = height - 32;
  const inner = Math.max(40, width - right);
  const toX = scale(spanX, [0, inner]);
  const toY = scale(spanY, reversed ? [top, bottom] : [bottom, top]);
  const floor = reversed ? bottom : Math.min(bottom, Math.max(top, toY(0)));
  const room = Math.max(2, Math.floor(inner / 84));
  const shownX = (xTicks ?? (xScale === "time" ? timeTicks(spanX, room) : ticksOf(spanX, room))).filter(t => t >= spanX[0] && t <= spanX[1]);

  // colorOf :: (ChartSeries, Number) -> String
  const colorOf = (s, i) => s.color ?? `var(--rv-series-${(i % 8) + 1})`;
  const ends = endLabels
    ? spread(series.flatMap((s, index) => {
      const last = s.points.filter(p => p.y !== null).pop();
      return last ? [{ index, y: toY(last.y ?? 0) }] : [];
    }), bottom)
    : [];

  const at = cursor === null ? undefined : xs[Math.min(cursor, xs.length - 1)];
  const found = at === undefined ? [] : series.flatMap((s, index) => {
    // A step holds its value until the next point.
    const point = s.shape === "step" ? s.points.filter(p => p.x <= at).pop() : s.points.find(p => p.x === at);
    return point && point.y !== null ? [{ index, series: s, y: point.y, text: point.low === undefined || point.high === undefined ? sayY(point.y) : `${sayY(point.y)} (${sayY(point.low)} – ${sayY(point.high)})` }] : [];
  });

  // toNearest :: PointerEvent -> Number
  const toNearest = event => {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left;
    return nearestIndex(xs.map(toX), x);
  };
  // onKeyDown :: KeyboardEvent -> ()
  const onKeyDown = event => {
    const last = xs.length - 1;
    const now = cursor ?? last;
    const next = { ArrowLeft: now - 1, ArrowRight: now + 1, Home: 0, End: last }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      setCursor(Math.max(0, Math.min(last, next)));
    } else if (event.key === "Escape") setCursor(null);
    else if (event.key === "Enter" && at !== undefined) onSelect?.(at);
  };

  const cursorX = at === undefined ? 0 : toX(at);
  return (
    <figure className={cx("rv-chart", className)} id={id} style={style}>
      <div className="rv-chart-frame" ref={ref}>
        <svg
          aria-label={label}
          className={onSelect ? "is-clickable" : undefined}
          height={height}
          onBlur={() => setCursor(null)}
          onClick={() => (at === undefined ? undefined : onSelect?.(at))}
          onKeyDown={onKeyDown}
          onPointerDown={e => setCursor(toNearest(e))}
          onPointerLeave={() => setCursor(null)}
          onPointerMove={e => setCursor(toNearest(e))}
          role="img"
          tabIndex={0}
          width={width}
        >
          {yTicks.map(t => (
            <g key={t}>
              <line className="rv-gridline" x1={0} x2={inner} y1={toY(t)} y2={toY(t)} />
              {ends.some(e => Math.abs(e.y - toY(t)) < 24) ? null : <text x={inner + 12} y={toY(t) + 5}>{sayY(t)}</text>}
            </g>
          ))}
          {shownX.map(t => {
            const x = toX(t);
            return <text key={t} textAnchor={x < 20 ? "start" : x > inner - 20 ? "end" : "middle"} x={x} y={height - 6}>{sayX(t)}</text>;
          })}
          {lines.map(l => {
            const place = l.axis === "y" ? { x1: 0, x2: inner, y1: toY(l.at), y2: toY(l.at) } : { x1: toX(l.at), x2: toX(l.at), y1: top, y2: bottom };
            return (
              <g key={`${l.axis}${l.at}`}>
                <line className="rv-markline" {...place} />
                {l.label ? <text x={l.axis === "y" ? 0 : place.x1 + 6} y={l.axis === "y" ? place.y1 + 18 : top + 12}>{l.label}</text> : null}
              </g>
            );
          })}
          {series.map((s, i) => {
            const color = colorOf(s, i);
            const places = s.points.map(p => (p.y === null ? null : { x: toX(p.x), y: toY(p.y) }));
            const step = s.shape === "step";
            const bands = stretches(s.points.map(p => (p.low === undefined || p.high === undefined ? null : { x: toX(p.x), low: toY(p.low), high: toY(p.high) })));
            return (
              <g key={s.id} style={{ color }}>
                {bands.map((b, n) => <path className="rv-band" d={bandOf(b, step)} key={n} />)}
                {s.area ? (
                  <>
                    <linearGradient id={gradient + i} x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="currentColor" stopOpacity={0.62} />
                      <stop offset="1" stopColor="currentColor" stopOpacity={0.14} />
                    </linearGradient>
                    {stretches(places).map((st, n) => <path d={`${pathOf(st, step)}V${floor.toFixed(1)}H${st[0]?.x.toFixed(1)}Z`} fill={`url(#${gradient}${i})`} key={n} />)}
                  </>
                ) : null}
                {s.shape === "dots" ? null : <path className="rv-line" d={pathOf(places, step)} strokeDasharray={s.dashed ? "6 6" : undefined} />}
                {live ? places.slice(-1).map((p, n) => (p ? <g className="rv-live" key={n}><circle className="rv-live-ring" cx={p.x} cy={p.y} r={5} /><circle className="rv-point" cx={p.x} cy={p.y} r={5} /></g> : null)) : null}
                {s.shape === "dots" || s.marked ? places.map((p, n) => (p ? <circle className="rv-point" cx={p.x} cy={p.y} key={n} r={s.shape === "dots" ? 4.5 : 4} /> : null)) : null}
              </g>
            );
          })}
          {ends.map(e => {
            const s = series[e.index];
            const last = s?.points.filter(p => p.y !== null).pop();
            if (!s || !last) return null;
            return <text className="rv-end" key={s.id} style={{ fill: colorOf(s, e.index) }} x={inner + 12} y={e.y + 6}>{sayY(last.y ?? 0)}</text>;
          })}
          {at === undefined ? null : (
            <g>
              <line className="rv-cursor" x1={cursorX} x2={cursorX} y1={top} y2={bottom} />
              {found.map(f => <circle className="rv-cursor-dot" cx={cursorX} cy={toY(f.y)} key={f.series.id} r={6} />)}
            </g>
          )}
        </svg>
        {at === undefined ? null : (
          <Readout from={cursorX} to={cursorX} width={width}>
            <div>{sayCursor(at)}</div>
            {found.map(f => (
              <div key={f.series.id}><span className="rv-swatch" style={{ background: colorOf(f.series, f.index) }} />{f.series.label}<strong>{f.text}</strong></div>
            ))}
          </Readout>
        )}
        <div aria-live="polite" className="rv-sr">{at === undefined ? "" : `${sayCursor(at)}: ${found.map(f => `${f.series.label} ${f.text}`).join(", ")}`}</div>
      </div>
      {legend ?? series.length > 1 ? <Legend items={series.map((s, i) => ({ label: s.label, color: colorOf(s, i) }))} /> : null}
    </figure>
  );
};
