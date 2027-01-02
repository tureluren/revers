import { cx } from "../core/cx.js";
import { useNumber } from "../core/provider.jsx";

// A score with its probability, from 0 to 1.
// ScoreCell :: {
//   home :: Number,
//   away :: Number,
//   p :: Number
// }

// ScoreMatrixProps :: {
//   ...BaseProps,
//   -- What it shows, for screen readers.
//   label :: String,
//   cells :: [ScoreCell],
//   -- Above the scores, and above the column with the winning margin.
//   resultsLabel :: String | Undefined,
//   marginLabel :: String | Undefined,
//   -- Beside the scores: about the first party, the draw and the second party.
//   captions :: [Node] | Undefined,
//   -- The score it became, with an outline.
//   actual :: { home :: Number, away :: Number } | Undefined,
//   -- Scores below this probability are left out.
//   smallest :: Number | Undefined
// }

const COLORS = { first: "var(--rv-first)", draw: "var(--rv-idle)", second: "var(--rv-second)" };

// A pale shade for the lower half and a strong one above, so that text stays readable on both.
// shadeOf :: (String, Number) -> Style
const shadeOf = (color, share) => {
  const strong = share >= 0.5;
  const mix = Math.round(strong ? 62 + (share - 0.5) * 76 : 4 + share * 56);
  return { background: `color-mix(in oklab, ${color} ${mix}%, var(--rv-soft))`, color: strong ? "var(--rv-ink)" : undefined };
};

// The probability of every score: a row per winning margin, and a column per goal of the loser.
// ScoreMatrix :: ScoreMatrixProps -> ReactElement
export const ScoreMatrix = ({ label, cells, resultsLabel, marginLabel, captions = [], actual, smallest = 0.0005, className, id, style }) => {
  const number = useNumber();
  // percent :: Number -> String
  const percent = p => (p > 0 && p < 0.001 ? "<" + number(0.1) : number(100 * p, { digits: 1 })) + "%";
  // isActual :: ScoreCell -> Boolean
  const isActual = c => actual !== undefined && c.home === actual.home && c.away === actual.away;
  const shown = cells.filter(c => c.p >= smallest || isActual(c));
  const highest = Math.max(0, ...shown.map(c => c.p));
  const margins = Array.from(new Set(shown.map(c => c.home - c.away))).sort((a, b) => b - a);
  // totalOf :: Number -> Number
  const totalOf = margin => cells.filter(c => c.home - c.away === margin).reduce((sum, c) => sum + c.p, 0);
  const highestTotal = Math.max(0, ...margins.map(totalOf));
  const columns = Math.max(0, ...shown.map(c => Math.min(c.home, c.away))) + 1;
  const blocks = [
    { key: "first", color: COLORS.first, rows: margins.filter(m => m > 0) },
    { key: "draw", color: COLORS.draw, rows: margins.filter(m => m === 0) },
    { key: "second", color: COLORS.second, rows: margins.filter(m => m < 0) }
  ];
  return (
    <div className={cx("rv-scores", className)} id={id} style={style}>
      <table aria-label={label}>
        {resultsLabel || marginLabel ? (
          <thead><tr><th colSpan={columns} scope="colgroup">{resultsLabel}</th><th className="rv-scores-caption" /><th scope="col">{marginLabel}</th></tr></thead>
        ) : null}
        {blocks.filter(b => b.rows.length > 0).map(b => (
          <tbody key={b.key}>
            {b.rows.map((margin, i) => (
              <tr key={margin}>
                {Array.from({ length: columns }, (_, lost) => {
                  const cell = shown.find(c => c.home - c.away === margin && Math.min(c.home, c.away) === lost);
                  return cell === undefined ? <td key={lost} /> : (
                    <td key={lost}>
                      <div className={cx("rv-score", isActual(cell) && "is-actual")} style={shadeOf(b.color, cell.p / (highest || 1))}><b>{cell.home}-{cell.away}</b><span>{percent(cell.p)}</span></div>
                    </td>
                  );
                })}
                {i === 0 ? <td className="rv-scores-caption" rowSpan={b.rows.length}>{captions[blocks.indexOf(b)]}</td> : null}
                <td><div className="rv-score" style={shadeOf(b.color, totalOf(margin) / (highestTotal || 1))}><b>{(margin > 0 ? "+" : "") + number(margin)}</b><span>{percent(totalOf(margin))}</span></div></td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
};
