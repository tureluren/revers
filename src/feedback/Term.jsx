import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { IconButton } from "../controls/IconButton.jsx";
import { Popover, Tooltip } from "./Popover.jsx";

// TermProps :: {
//   ...BaseProps,
//   -- The word in full.
//   term :: String,
//   -- One sentence, on hover.
//   short :: String,
//   -- The whole story, on a click. Left out: the short one.
//   long :: Node | Undefined,
//   -- Below the long text, for example a link to all terms.
//   footer :: Node | Undefined,
//   -- How the word is written here. Left out: the term.
//   children :: Node | Undefined
// }

// Explanation :: { title :: String, children :: Node | Undefined, footer :: Node | Undefined } -> ReactElement
const Explanation = ({ title, children, footer }) => (
  <div className="rv-explanation">
    <strong>{title}</strong>
    <div>{children}</div>
    {footer ? <div className="rv-explanation-footer">{footer}</div> : null}
  </div>
);

// A difficult word with its explanation behind it.
// Term :: TermProps -> ReactElement
export const Term = ({ term, short, long, footer, children, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <Popover content={<Explanation footer={footer} title={term}>{long ?? short}</Explanation>} label={term}>
      <button aria-label={`${messages.explain}: ${term}`} className={cx("rv-term", className)} id={id} style={style} type="button">
        <Tooltip content={short}><span>{children ?? term}</span></Tooltip>
      </button>
    </Popover>
  );
};

// InfoTipProps :: {
//   ...BaseProps,
//   title :: String,
//   footer :: Node | Undefined,
//   children :: Node | Undefined
// }

// An info button next to a field or a heading.
// InfoTip :: InfoTipProps -> ReactElement
export const InfoTip = ({ title, footer, children, className, id, style }) => {
  const { messages } = useRevers();
  return (
    <Popover content={<Explanation footer={footer} title={title}>{children}</Explanation>} label={title}>
      <IconButton className={cx("rv-infotip", className)} icon="info" id={id} label={`${messages.explain}: ${title}`} size="small" style={style} variant="bare" />
    </Popover>
  );
};
