import { cx } from "../core/cx.js";
import { useNearEnd } from "../core/hooks.js";
import { useRevers } from "../core/provider.jsx";
import { Spinner } from "../feedback/Progress.jsx";
// ::types ../core/provider.jsx

// StatusCell :: {
//   text :: String,
//   -- For a narrow place, for example only the number.
//   short :: String | Undefined,
//   -- `positive`: done. `info`: on its way. `warning`: something is wrong. `neutral`: nothing to say.
//   intent :: Intent | Undefined,
//   -- From 0 to 1: how much there is already, as a small bar.
//   share :: Number | Undefined,
//   -- The whole story, for the pointer and for a screen reader.
//   title :: String | Undefined,
//   href :: String | Undefined
// }

// StatusColumn :: {
//   key :: String,
//   label :: String,
//   short :: String | Undefined,
//   align :: "left" | "right" | Undefined
// }

// StatusRow :: {
//   key :: String,
//   label :: String,
//   -- Quietly after the label.
//   note :: String | Undefined,
//   -- Where the name of the row leads, for example to the list of that day.
//   href :: String | Undefined,
//   -- The row it is about now, for example today.
//   current :: Boolean | Undefined,
//   -- By the key of the column. A missing one stays empty.
//   cells :: Object String StatusCell
// }

// StatusGridProps :: {
//   ...BaseProps,
//   -- For a screen reader.
//   label :: String,
//   -- Above the names of the rows.
//   corner :: String,
//   columns :: [StatusColumn],
//   rows :: [StatusRow],
//   -- Not higher than this, in pixels: the rest scrolls below a head that stays in view.
//   maxHeight :: Number | Undefined,
//   -- There are more rows: they load when the end comes near.
//   hasMore :: Boolean | Undefined,
//   onMore :: (() -> ()) | Undefined,
//   loadingMore :: Boolean | Undefined
// }

// Words :: { text :: String, short :: String | Undefined } -> ReactElement
const Words = ({ text, short }) => (short === undefined || short === text ? <>{text}</> : <><span className="rv-long">{text}</span><span className="rv-short">{short}</span></>);

// Cell :: { cell :: StatusCell, about :: String } -> ReactElement
const Cell = ({ cell, about }) => {
  const { link: Link } = useRevers();
  const inside = (
    <>
      <span aria-hidden={cell.title === undefined ? undefined : true}><Words short={cell.short} text={cell.text} /></span>
      {cell.title === undefined ? null : <span className="rv-sr">{about + ": " + cell.title}</span>}
      {cell.share === undefined ? null : <i aria-hidden><b style={{ width: Math.round(Math.min(1, Math.max(0, cell.share)) * 100) + "%" }} /></i>}
    </>
  );
  const name = cx("rv-statusgrid-cell", cell.intent === undefined ? undefined : `is-${cell.intent}`);
  return cell.href === undefined
    ? <span className={name} title={cell.title}>{inside}</span>
    : <Link className={name} href={cell.href} title={cell.title}>{inside}</Link>;
};

// RowName :: { row :: StatusRow } -> ReactElement
const RowName = ({ row }) => {
  const { link: Link } = useRevers();
  return row.href === undefined ? <>{row.label}</> : <Link className="rv-statusgrid-row" href={row.href}>{row.label}</Link>;
};

// Whether everything is there, for example per day and per kind: a mark when it is, a
// number with a small bar when it is on its way, and a colour only when something is wrong.
// StatusGrid :: StatusGridProps -> ReactElement
export const StatusGrid = ({ label, corner, columns, rows, maxHeight, hasMore = false, onMore, loadingMore = false, className, id, style }) => {
  const end = useNearEnd(hasMore && !loadingMore, () => onMore?.());
  const scrolls = maxHeight !== undefined;
  return (
    <div aria-label={scrolls ? label : undefined} className={cx("rv-statusgrid-frame", scrolls && "is-scrolling", className)} id={id} role={scrolls ? "region" : undefined} style={scrolls ? { maxHeight, ...style } : style} tabIndex={scrolls ? 0 : undefined}>
      <table aria-label={label} className="rv-statusgrid">
        <thead><tr><th scope="col">{corner}</th>{columns.map(c => <th className={c.align === "right" ? "is-right" : undefined} key={c.key} scope="col"><Words short={c.short} text={c.label} /></th>)}</tr></thead>
        <tbody>
          {rows.map(row => (
            <tr aria-current={row.current ? "true" : undefined} key={row.key}>
              <th scope="row"><RowName row={row} />{row.note === undefined ? null : <small>{row.note}</small>}</th>
              {columns.map(c => <td className={c.align === "right" ? "is-right" : undefined} key={c.key}>{row.cells[c.key] === undefined ? null : <Cell about={row.label + ", " + c.label} cell={row.cells[c.key]} />}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {hasMore ? <div className="rv-more" ref={end}>{loadingMore ? <Spinner /> : null}</div> : null}
    </div>
  );
};
