import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";

// SetScore :: {
//   first :: Number,
//   second :: Number,
//   -- The points of the loser in the tie-break.
//   tiebreak :: Number | Undefined
// }

// SetScoresProps :: {
//   ...BaseProps,
//   label :: String,
//   -- The names of the two parties.
//   names :: [String, String],
//   sets :: [SetScore]
// }

// The score of every set, as on a tennis scoreboard. Knows only the results; for the games themselves there is `SetOverview`.
// SetScores :: SetScoresProps -> ReactElement
export const SetScores = ({ label, names, sets, className, id, style }) => {
  const { messages } = useRevers();
  // row :: ("first" | "second", String) -> ReactElement
  const row = (side, name) => (
    <tr>
      <th scope="row">{name}</th>
      {sets.map((s, i) => {
        const [own, other] = side === "first" ? [s.first, s.second] : [s.second, s.first];
        return <td className={own > other ? "is-won" : undefined} key={i}>{own}{own < other && s.tiebreak !== undefined ? <sup>{s.tiebreak}</sup> : null}</td>;
      })}
    </tr>
  );
  return (
    <table className={cx("rv-setscores", className)} id={id} style={style}>
      <caption className="rv-sr">{label}</caption>
      <thead className="rv-sr"><tr><th scope="col">{messages.team}</th>{sets.map((_, i) => <th key={i} scope="col">{i + 1}</th>)}</tr></thead>
      <tbody>{row("first", names[0])}{row("second", names[1])}</tbody>
    </table>
  );
};
