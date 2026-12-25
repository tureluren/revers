import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { InfoTip } from "../feedback/Term.jsx";

// BigNumberProps :: {
//   ...BaseProps,
//   label :: Node | Undefined,
//   value :: Node,
//   -- How sure it is: "0.04" is written small as ± 0.04 behind the number.
//   margin :: Node | Undefined,
//   -- Below it: the change, or what it means.
//   note :: Node | Undefined
// }

// Never on a line of its own.
// Margin :: { children :: Node | Undefined } -> ReactElement | Null
const Margin = ({ children }) => (children === undefined || children === null ? null : <small className="rv-margin">{"\u00a0± "}{children}</small>);

// The one number this screen is about. The rest explains it.
// BigNumber :: BigNumberProps -> ReactElement
export const BigNumber = ({ label, value, margin, note, className, id, style }) => (
  <div className={cx("rv-bignumber", className)} id={id} style={style}>
    {label ? <div className="rv-bignumber-label">{label}</div> : null}
    <div className="rv-bignumber-value">{value}<Margin>{margin}</Margin></div>
    {note ? <div className="rv-bignumber-note">{note}</div> : null}
  </div>
);

// StatItem :: {
//   label :: String,
//   value :: Node,
//   -- How sure it is, small as ± behind the number.
//   margin :: Node | Undefined,
//   -- One short line. Longer than that belongs in `help`.
//   note :: Node | Undefined,
//   -- The explanation, behind an info button next to the label.
//   help :: Node | Undefined,
//   intent :: Intent | Undefined,
//   -- Opens what is behind the number.
//   href :: String | Undefined,
//   -- Instead of the label, for example a `Term`.
//   explained :: Node | Undefined
// }

// StatProps :: {
//   ...BaseProps,
//   items :: [StatItem]
// }

// A row of facts.
// Stat :: StatProps -> ReactElement
export const Stat = ({ items, className, id, style }) => {
  const { link: Link } = useRevers();
  return (
    <dl className={cx("rv-stats", className)} id={id} style={style}>
      {items.map(item => (
        <div key={item.label}>
          <dd className={item.intent ? `rv-text-is-${item.intent}` : undefined}>
            {item.href === undefined ? item.value : <Link aria-label={item.label} href={item.href}>{item.value}</Link>}
            <Margin>{item.margin}</Margin>
          </dd>
          <dt>{item.explained ?? item.label}{item.help ? <InfoTip title={item.label}>{item.help}</InfoTip> : null}{item.note ? <small>{item.note}</small> : null}</dt>
        </div>
      ))}
    </dl>
  );
};
