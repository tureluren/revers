import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
// ::types ../core/messages.js

// FormGuideProps :: {
//   ...BaseProps,
//   -- The newest one last.
//   results :: [Result]
// }

// resultWord :: (Result, Messages) -> String
export const resultWord = (result, messages) => ({ win: messages.won, draw: messages.drawn, loss: messages.lost })[result];
// letter :: (Result, Messages) -> String
const letter = (result, messages) => ({ win: messages.wonShort, draw: messages.drawnShort, loss: messages.lostShort })[result];

// The last results, the newest on the right.
// FormGuide :: FormGuideProps -> ReactElement
export const FormGuide = ({ results, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <span aria-label={results.map(r => resultWord(r, messages)).join(", ")} className={cx("rv-form", className)} id={id} role="img" style={style}>
      {results.map((r, i) => <span aria-hidden className={`is-${r}`} key={i}>{letter(r, messages)}</span>)}
    </span>
  );
};
