import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// MarginItem :: {
//   label :: String,
//   -- Instead of the label, for example a `Term`.
//   explained :: Node | Undefined,
//   value :: Number,
//   -- How sure it is: the band runs from the value minus this to the value plus this.
//   margin :: Number | Undefined,
//   -- How the number is written, for example "+0.02 ± 0.04".
//   text :: String | Undefined,
//   -- Small, below the bar.
//   note :: Node | Undefined,
//   -- A scale of its own.
//   low :: Number | Undefined,
//   high :: Number | Undefined,
//   -- What to compare with on this scale.
//   center :: Number | Undefined
// }

// MarginBarProps :: {
//   ...BaseProps,
//   items :: [MarginItem],
//   low :: Number | Undefined,
//   high :: Number | Undefined,
//   -- The line to compare with: the average, or no effect.
//   center :: Number | Undefined,
//   -- What the line in the middle is, for example "average". Once, below the bars.
//   centerLabel :: String | Undefined
// }

// A number with its margin on a scale. When the band crosses the line, it may be chance.
// MarginBar :: MarginBarProps -> ReactElement
export const MarginBar = ({ items, low = 0, high = 100, center, centerLabel, className, id, style }) => {
  const number = useNumber();
  return (
    <div className={cx("rv-margins", className)} id={id} style={style}>
      <ul>
        {items.map(i => {
          const [from, to] = [i.low ?? low, i.high ?? high];
          // at :: Number -> Number
          const at = n => Math.min(100, Math.max(0, ((n - from) / (to - from || 1)) * 100));
          const margin = i.margin ?? 0;
          const [left, right] = [at(i.value - margin), at(i.value + margin)];
          const line = i.center ?? center;
          return (
            <li key={i.label}>
              <div className="rv-margin-words"><span>{i.explained ?? i.label}</span><strong>{i.text ?? number(i.value) + (i.margin === undefined ? "" : " ± " + number(i.margin))}</strong></div>
              <div aria-hidden className="rv-margin-track">
                {margin > 0 ? <span style={{ left: left + "%", width: right - left + "%" }} /> : null}
                {line === undefined ? null : <i style={{ left: at(line) + "%" }} />}
                <b style={{ left: at(i.value) + "%" }} />
              </div>
              {i.note ? <small>{i.note}</small> : null}
            </li>
          );
        })}
      </ul>
      {centerLabel ? <div className="rv-margin-key"><i aria-hidden />{centerLabel}</div> : null}
    </div>
  );
};
