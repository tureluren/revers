import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";

// A party on the scoreboard.
// ScoreParty :: {
//   name :: String,
//   -- Below the name, for example "1st in the table".
//   note :: Node | Undefined,
//   -- Left out: the match has not started.
//   score :: Number | String | Undefined,
//   -- A crest or a photo.
//   image :: Node | Undefined,
//   href :: String | Undefined
// }

// ScoreboardProps :: {
//   ...BaseProps,
//   first :: ScoreParty,
//   second :: ScoreParty,
//   -- Below the score: the minute, the end, or when it starts.
//   status :: Node | Undefined,
//   -- Between the names while there is no score.
//   versus :: String | Undefined,
//   -- More below it, for example the sets.
//   children :: Node | Undefined
// }

// The score, for every sport.
// Scoreboard :: ScoreboardProps -> ReactElement
export const Scoreboard = ({ first, second, status, versus = "–", children, className, id, style }) => {
  const { link: Link } = useRevers();
  // party :: (Side, ScoreParty) -> ReactElement
  const party = (side, p) => (
    <div className={`rv-party is-${side}`}>
      {p.image}
      <div>
        <div className="rv-party-name">{p.href === undefined ? p.name : <Link href={p.href}>{p.name}</Link>}</div>
        {p.note ? <div className="rv-party-note">{p.note}</div> : null}
      </div>
    </div>
  );
  const started = first.score !== undefined && second.score !== undefined;
  return (
    <div className={cx("rv-scoreboard", className)} id={id} style={style}>
      {party("first", first)}
      <div className="rv-score">
        {started ? <div className="rv-score-numbers"><span className="is-first">{first.score}</span><span className="is-dash">-</span><span className="is-second">{second.score}</span></div> : <div className="rv-score-versus">{versus}</div>}
        {status ? <div className="rv-score-status">{status}</div> : null}
      </div>
      {party("second", second)}
      {children ? <div className="rv-scoreboard-more">{children}</div> : null}
    </div>
  );
};
