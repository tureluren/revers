import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { resultWord } from "../figures/FormGuide.jsx";

// MatchItem :: {
//   id :: String,
//   -- The opponent, or both teams.
//   title :: Node,
//   -- Below it, for example "Away, matchday 17".
//   note :: Node | Undefined,
//   -- The score, or the time of a match to come.
//   score :: Node,
//   result :: Result | Undefined,
//   href :: String | Undefined
// }

// MatchListProps :: {
//   ...BaseProps,
//   label :: String,
//   matches :: [MatchItem]
// }

// Results of a club, or matches to come.
// MatchList :: MatchListProps -> ReactElement
export const MatchList = ({ label, matches, className, id, style }) => {
  const { messages, link: Link } = useRevers();
  return (
    <ul aria-label={label} className={cx("rv-matches", className)} id={id} style={style}>
      {matches.map(m => {
        const content = (
          <>
            <span><strong>{m.title}</strong>{m.note ? <small>{m.note}</small> : null}</span>
            <span className="rv-match-score"><strong>{m.score}</strong>{m.result ? <small className={`is-${m.result}`}>{resultWord(m.result, messages)}</small> : null}</span>
          </>
        );
        return <li key={m.id}>{m.href === undefined ? <div className="rv-match">{content}</div> : <Link className="rv-match" href={m.href}>{content}</Link>}</li>;
      })}
    </ul>
  );
};
