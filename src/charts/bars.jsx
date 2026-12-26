import { cx } from "../core/cx.js";
import { resultWord } from "../figures/FormGuide.jsx";
import { useNumber, useRevers } from "../core/provider.jsx";
import { Legend } from "./Legend.jsx";
import { extent } from "./scale.js";

// percent :: Number -> String
const percent = part => Math.min(100, Math.max(0, part * 100)).toFixed(2) + "%";

// CompareItem :: {
//   label :: String,
//   first :: Number,
//   second :: Number,
//   -- How the numbers are written, for example "54%".
//   firstText :: String | Undefined,
//   secondText :: String | Undefined
// }

// CompareProps :: {
//   ...BaseProps,
//   items :: [CompareItem],
//   -- The names of the two parties, for screen readers.
//   names :: [String, String] | Undefined
// }

// Two parties next to each other. The bar divides the total.
// Compare :: CompareProps -> ReactElement
export const Compare = ({ items, names, className, id, style }) => {
  const number = useNumber();
  return (
    <dl className={cx("rv-compare", className)} id={id} style={style}>
      {items.map(i => {
        const total = i.first + i.second;
        // Never so narrow that the number does not fit.
        const part = total === 0 ? 0.5 : Math.min(0.82, Math.max(0.18, i.first / total));
        return (
          <div key={i.label}>
            <dt>{i.label}</dt>
            <dd>
              <span className="is-first" style={{ width: percent(part) }}>{names ? <span className="rv-sr">{names[0]} </span> : null}{i.firstText ?? number(i.first)}</span>
              <span className="is-second">{names ? <span className="rv-sr">{names[1]} </span> : null}{i.secondText ?? number(i.second)}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
};

// ResultItem :: {
//   label :: String,
//   result :: Result,
//   -- How big the difference was.
//   margin :: Number,
//   -- For the mouse and for screen readers, for example "Westmeer 2-1".
//   title :: String | Undefined
// }

// ResultBarsProps :: {
//   ...BaseProps,
//   label :: String,
//   items :: [ResultItem],
//   height :: Number | Undefined,
//   onSelect :: (Number -> ()) | Undefined,
//   -- Below it, for example "Higher is a bigger difference".
//   note :: Node | Undefined
// }

// One bar for every match: up is won and green, down is lost and red.
// ResultBars :: ResultBarsProps -> ReactElement
export const ResultBars = ({ label, items, height = 120, onSelect, note, className, id, style }) => {
  const { messages } = useRevers();
  const largest = Math.max(1, ...items.map(i => Math.abs(i.margin)));
  return (
    <div className={cx("rv-results", className)} id={id} style={style}>
      <ol aria-label={label}>
        {items.map((item, i) => {
          const words = `${item.label}: ${item.title ?? resultWord(item.result, messages)}`;
          const size = item.result === "draw" ? 10 : 10 + (Math.abs(item.margin) / largest) * (height / 2 - 14);
          const bar = <span className={cx("rv-result", `is-${item.result}`)} style={{ height }}><span style={{ height: size }} /></span>;
          return (
            <li key={i} title={words}>
              {onSelect ? <button aria-label={words} onClick={() => onSelect(i)} type="button">{bar}</button> : <><span className="rv-sr">{words}</span>{bar}</>}
              <span aria-hidden className="rv-bar-label">{item.label}</span>
            </li>
          );
        })}
      </ol>
      <Legend items={[{ label: messages.won, color: "var(--rv-gain)" }, { label: messages.lost, color: "var(--rv-loss)" }, { label: messages.drawn, color: "var(--rv-idle)" }]}>{note}</Legend>
    </div>
  );
};

// RatingBarItem :: {
//   label :: String,
//   -- `null` did not play.
//   value :: Number | Null,
//   title :: String | Undefined
// }

// RatingBarsProps :: {
//   ...BaseProps,
//   label :: String,
//   items :: [RatingBarItem],
//   -- From here on a bar is yellow.
//   highlightFrom :: Number,
//   -- Where the bars start.
//   min :: Number | Undefined,
//   max :: Number | Undefined,
//   digits :: Number | Undefined,
//   height :: Number | Undefined,
//   note :: Node | Undefined
// }

// A rating for every match, with the best ones in yellow.
// RatingBars :: RatingBarsProps -> ReactElement
export const RatingBars = ({ label, items, highlightFrom, min = 0, max, digits = 1, height = 130, note, className, id, style }) => {
  const number = useNumber();
  const top = max ?? extent(items.map(i => i.value))[1];
  return (
    <div className={cx("rv-ratingbars", className)} id={id} style={style}>
      <ol aria-label={label}>
        {items.map((item, i) => (
          <li key={i} title={item.title}>
            <span className="rv-ratingbar" style={{ height }}>
              <strong>{number(item.value, { digits })}</strong>
              {item.value === null ? null : <span className={item.value >= highlightFrom ? "is-high" : undefined} style={{ height: Math.max(3, ((item.value - min) / (top - min || 1)) * (height - 26)) }} />}
            </span>
            <span className="rv-bar-label">{item.label}</span>
          </li>
        ))}
      </ol>
      {note ? <div className="rv-note">{note}</div> : null}
    </div>
  );
};

// RankedItem :: {
//   label :: String,
//   value :: Number,
//   text :: String | Undefined,
//   -- The place in the group.
//   rank :: Number | Undefined,
//   -- From 0 to 1: how far the bar goes.
//   part :: Number,
//   -- From 0 to 1: the pink mark to compare with, for example the average.
//   compare :: Number | Undefined
// }

// RankedBarProps :: {
//   ...BaseProps,
//   title :: Node | Undefined,
//   items :: [RankedItem],
//   -- What the pink mark is, for screen readers.
//   compareLabel :: String | Undefined
// }

// The place in a group, with a pink mark for the comparison.
// RankedBar :: RankedBarProps -> ReactElement
export const RankedBar = ({ title, items, compareLabel, className, id, style }) => {
  const number = useNumber();
  const { messages } = useRevers();
  return (
    <div className={cx("rv-ranked", className)} id={id} style={style}>
      {title ? <div className="rv-ranked-title">{title}</div> : null}
      <ul>
        {items.map(i => (
          <li key={i.label}>
            <div><span>{i.label}</span><strong>{i.text ?? number(i.value)}</strong>{i.rank === undefined ? null : <span className="rv-ranked-place">{messages.rank(i.rank)}</span>}</div>
            <div className="rv-track">
              <span style={{ width: percent(i.part) }} />
              {i.compare === undefined ? null : <i aria-label={compareLabel ? `${compareLabel}: ${number(i.compare, { percent: true })}` : undefined} role={compareLabel ? "img" : undefined} style={{ left: percent(i.compare) }} title={compareLabel} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// RangeBarProps :: {
//   ...BaseProps,
//   label :: String | Undefined,
//   low :: Number,
//   high :: Number,
//   value :: Number,
//   format :: (Number -> String) | Undefined,
//   -- On one line, for in a table.
//   inline :: Boolean | Undefined
// }

// Where it is now between low and high.
// RangeBar :: RangeBarProps -> ReactElement
export const RangeBar = ({ label, low, high, value, format, inline, className, id, style }) => {
  const number = useNumber();
  const say = format ?? (n => number(n));
  const words = `${label ? label + ": " : ""}${say(value)} (${say(low)} – ${say(high)})`;
  return (
    <div aria-label={words} className={cx("rv-range", inline && "is-inline", className)} id={id} role="img" style={style} title={words}>
      <span>{say(low)}</span>
      {inline ? null : <strong>{label}</strong>}
      <div><i style={{ left: percent((value - low) / (high - low || 1)) }} /></div>
      <span>{say(high)}</span>
    </div>
  );
};

// DivergingItem :: {
//   label :: String,
//   value :: Number,
//   text :: String | Undefined
// }

// DivergingBarProps :: {
//   ...BaseProps,
//   items :: [DivergingItem]
// }

// Above and below zero.
// DivergingBar :: DivergingBarProps -> ReactElement
export const DivergingBar = ({ items, className, id, style }) => {
  const number = useNumber();
  const largest = Math.max(...items.map(i => Math.abs(i.value)), 1e-9);
  return (
    <ul className={cx("rv-diverging", className)} id={id} style={style}>
      {items.map(i => {
        const size = (Math.abs(i.value) / largest) * 50;
        return (
          <li key={i.label}>
            <span>{i.label}</span>
            <div><span className={i.value < 0 ? "is-down" : "is-up"} style={{ width: size + "%", left: i.value < 0 ? 50 - size + "%" : "50%" }} /></div>
            <strong>{i.text ?? number(i.value, { signed: true })}</strong>
          </li>
        );
      })}
    </ul>
  );
};

// BarListItem :: {
//   label :: String,
//   value :: Number,
//   text :: String | Undefined,
//   href :: String | Undefined
// }

// BarListProps :: {
//   ...BaseProps,
//   items :: [BarListItem],
//   -- The value of a full bar. Left out: the highest one.
//   max :: Number | Undefined
// }

// A short top five.
// BarList :: BarListProps -> ReactElement
export const BarList = ({ items, max, className, id, style }) => {
  const number = useNumber();
  const { link: Link } = useRevers();
  const top = max ?? Math.max(...items.map(i => i.value), 1e-9);
  return (
    <ul className={cx("rv-barlist", className)} id={id} style={style}>
      {items.map(i => (
        <li key={i.label}>
          <div><span>{i.href === undefined ? i.label : <Link href={i.href}>{i.label}</Link>}</span><strong>{i.text ?? number(i.value)}</strong></div>
          <div className="rv-track"><span style={{ width: percent(i.value / top) }} /></div>
        </li>
      ))}
    </ul>
  );
};

// SharePart :: {
//   label :: String,
//   value :: Number,
//   text :: String | Undefined,
//   color :: String | Undefined
// }

// ShareBarProps :: {
//   ...BaseProps,
//   label :: String,
//   parts :: [SharePart],
//   -- Left out: with names and shares below the bar.
//   legend :: Boolean | Undefined,
//   -- The shares are written in the bar itself.
//   inside :: Boolean | Undefined
// }

// How a whole is divided, for example the chances of win, draw and loss.
// ShareBar :: ShareBarProps -> ReactElement
export const ShareBar = ({ label, parts, legend = true, inside, className, id, style }) => {
  const number = useNumber();
  const total = parts.reduce((t, p) => t + p.value, 0) || 1;
  // say :: SharePart -> String
  const say = p => p.text ?? number(p.value / total, { percent: true });
  // colorOf :: (SharePart, Number) -> String
  const colorOf = (p, i) => p.color ?? `var(--rv-share-${(i % 8) + 1})`;
  return (
    <div className={cx("rv-share", inside && "is-inside", className)} id={id} style={style}>
      <div aria-label={`${label}: ${parts.map(p => `${p.label} ${say(p)}`).join(", ")}`} className="rv-share-bar" role="img">
        {parts.map((p, i) => <span key={p.label} style={{ width: percent(p.value / total), background: colorOf(p, i) }} title={`${p.label} ${say(p)}`}>{inside ? say(p) : null}</span>)}
      </div>
      {legend ? <Legend items={parts.map((p, i) => ({ label: `${p.label} ${say(p)}`, color: colorOf(p, i) }))} /> : null}
    </div>
  );
};
