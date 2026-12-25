import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";

// PlayerMarkerProps :: {
//   ...BaseProps,
//   side :: Side | Undefined,
//   -- The shirt number, or initials.
//   number :: Node | Undefined,
//   name :: Node | Undefined,
//   -- Below the name, for example the position.
//   note :: Node | Undefined,
//   href :: String | Undefined
// }

// A player, the same as on the field.
// PlayerMarker :: PlayerMarkerProps -> ReactElement
export const PlayerMarker = ({ side = "first", number, name, note, href, className, id, style }) => {
  const { link: Link } = useRevers();
  const content = (
    <>
      <span className={`rv-marker-dot is-${side}`}>{number}</span>
      {name || note ? <span className="rv-marker-words"><span>{name}</span>{note ? <small>{note}</small> : null}</span> : null}
    </>
  );
  const classes = cx("rv-marker", className);
  return href === undefined ? <span className={classes} id={id} style={style}>{content}</span> : <Link className={classes} href={href} style={style}>{content}</Link>;
};
