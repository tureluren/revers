import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";

// Part :: {
//   key :: String,
//   label :: String,
//   -- One or two words: how this part stands, for example "saved".
//   state :: String | Undefined,
//   intent :: Intent | Undefined,
//   -- Then the part is a link.
//   href :: String | Undefined
// }

// PartNavProps :: {
//   ...BaseProps,
//   -- For screen readers.
//   label :: String,
//   parts :: [Part],
//   active :: String,
//   -- For parts without `href`.
//   onChange :: (String -> ()) | Undefined,
//   -- The active part.
//   children :: Node | Undefined
// }

// A long form or a large setting in parts: all of them on the left with how they stand, one open on the right. Where it is narrow, the parts become a row that slides.
// PartNav :: PartNavProps -> ReactElement
export const PartNav = ({ label, parts, active, onChange, children, className, id, style }) => {
  const { link: Link } = useRevers();
  return (
    <div className={cx("rv-parts", className)} id={id} style={style}>
      <div className="rv-parts-inside">
        <nav aria-label={label}>
          <ul>
            {parts.map(({ key, label: name, state, intent = "neutral", href }) => {
              const current = key === active ? "true" : undefined;
              const words = <><span className={`rv-part-dot is-${intent}`} /><span>{name}{state ? <small>{state}</small> : null}</span></>;
              return (
                <li key={key}>
                  {href === undefined
                    ? <button aria-current={current} className="rv-part" onClick={() => onChange?.(key)} type="button">{words}</button>
                    : <Link aria-current={current} className="rv-part" href={href}>{words}</Link>}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="rv-parts-body">{children}</div>
      </div>
    </div>
  );
};
