import { Fragment } from "react";
import { useBreakpoint, useControlled, useNearEnd, useOverflows } from "../core/hooks.js";
import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { Icon } from "../icons/Icon.jsx";
import { Checkbox } from "../controls/Toggles.jsx";
import { Select } from "../controls/Select.jsx";
import { Spinner } from "../feedback/Progress.jsx";

// A column. `row` is the type of your rows.
// Column :: {
//   key :: String,
//   -- Empty for a column that needs no name, for example of buttons.
//   label :: String,
//   render :: a -> Node,
//   -- What to sort by. Left out: this column does not sort, unless `sortable`.
//   sortValue :: (a -> String | Number | Null) | Undefined,
//   -- Sorts elsewhere, for example on the server: follow `onSortChange`.
//   sortable :: Boolean | Undefined,
//   -- Numbers go to the right.
//   align :: "left" | "right" | "center" | Undefined,
//   -- Not when the table has the width it has on this screen, or less: "phone" is below 560 pixels, "tablet" below 780.
//   hideBelow :: Breakpoint | Undefined,
//   -- As in CSS, for example "30%".
//   width :: String | Undefined,
//   -- The width when the table itself is below 560 pixels wide.
//   narrowWidth :: String | Undefined,
//   -- The column that names the row.
//   isTitle :: Boolean | Undefined,
//   -- Only these rows show something: for an exception. Without any the column is gone.
//   only :: (a -> Boolean) | Undefined,
//   -- Other content in the head, for example a `Term`.
//   header :: Node | Undefined
// }

// Sort :: {
//   key :: String,
//   descending :: Boolean
// }

// DataTableProps :: {
//   ...BaseProps,
//   -- What the table shows, for screen readers.
//   label :: String,
//   columns :: [Column a],
//   rows :: [a],
//   rowKey :: (a, Number) -> String,
//   sort :: Sort | Null | Undefined,
//   defaultSort :: Sort | Null | Undefined,
//   -- `null` is the order of the rows themselves.
//   onSortChange :: (Sort | Null -> ()) | Undefined,
//   -- A press on a row.
//   onSelect :: (a -> ()) | Undefined,
//   -- Every row is a link.
//   rowHref :: (a -> String) | Undefined,
//   selectedKey :: String | Undefined,
//   -- The rows with a tick, for an action on several rows at once: show that in an `ActionBar`. Left out: no boxes. May hold keys of rows that are not here now.
//   checkedKeys :: [String] | Undefined,
//   onCheck :: ([String] -> ()) | Undefined,
//   -- The name of a row for a screen reader, next to its box.
//   checkLabel :: (a -> String) | Undefined,
//   -- The row that is open, with `renderOpen` below it. Open and close it in `onSelect`; `null` is none.
//   openKey :: String | Null | Undefined,
//   -- What an open row shows, over the full width: details, or a form.
//   renderOpen :: (a -> Node) | Undefined,
//   -- Rows with the same answer stand together below a heading, for example those of one day. Sorting works inside a group.
//   groupBy :: (a -> String) | Undefined,
//   -- What the heading says. Left out: the answer of `groupBy`.
//   groupLabel :: ((String, [a]) -> Node) | Undefined,
//   -- A larger heading above the groups that belong together, for example a day above its competitions. Needs `groupBy`, and rows that are already in this order.
//   sectionBy :: (a -> String) | Undefined,
//   -- What that heading says. Left out: the answer of `sectionBy`.
//   sectionLabel :: (String -> Node) | Undefined,
//   density :: Density | Undefined,
//   -- The head stays in view, as long as the table fits.
//   stickyHead :: Boolean | Undefined,
//   -- The columns follow `width` only, whatever is in them. Long text can then end in dots.
//   fixed :: Boolean | Undefined,
//   -- On a phone every row becomes this card instead.
//   renderCard :: (a -> Node) | Undefined,
//   -- A button of its own next to that card, for example a `FavoriteButton`. In the table it goes in a column.
//   cardAction :: (a -> Node) | Undefined,
//   -- There are more rows: they load when the end comes near.
//   hasMore :: Boolean | Undefined,
//   onMore :: (() -> ()) | Undefined,
//   loadingMore :: Boolean | Undefined,
//   -- Without rows, usually an `EmptyState`.
//   empty :: Node | Undefined
// }

// compare :: (String | Number | Null, String | Number | Null, String) -> Number
const compare = (a, b, locale) => {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), locale, { numeric: true });
};

// Sorted by a column; rows without a value are always at the end.
// sortRows :: ([a], [Column a], Sort | Null, String) -> [a]
export const sortRows = (rows, columns, sort, locale) => {
  const value = columns.find(c => c.key === sort?.key)?.sortValue;
  if (!sort || !value) return rows;
  // missing :: String | Number | Null -> Boolean
  const missing = v => v === null || Number.isNaN(v);
  return rows
    .map((row, index) => ({ row, index, value: value(row) }))
    .sort((a, b) => {
      if (missing(a.value) || missing(b.value)) return Number(missing(a.value)) - Number(missing(b.value)) || a.index - b.index;
      return compare(a.value, b.value, locale) * (sort.descending ? -1 : 1) || a.index - b.index;
    })
    .map(r => r.row);
};

// The rows of each group together, in the order in which the groups first appear.
// groupRows :: ([a], (a -> String) | Undefined) -> [[String, [a]]]
export const groupRows = (rows, groupBy) => {
  if (!groupBy) return [["", rows]];
  const groups = new Map();
  rows.forEach(row => groups.set(groupBy(row), (groups.get(groupBy(row)) ?? []).concat([row])));
  return Array.from(groups.keys(), key => [key, groups.get(key) ?? []]);
};

// First a press sorts up, then down, then not.
// nextSort :: (Sort | Null, String) -> Sort | Null
export const nextSort = (sort, key) =>
  sort?.key !== key ? { key, descending: false } : sort.descending ? null : { key, descending: true };

// Ticks all of these, or none when they all have a tick. What is not here now stays as it was.
// checkAll :: ([String], [String]) -> [String]
export const checkAll = (checked, keys) =>
  keys.every(key => checked.includes(key)) ? checked.filter(key => !keys.includes(key)) : checked.concat(keys.filter(key => !checked.includes(key)));

// A control inside a row does its own thing, and does not select the row.
// onControl :: Event -> Boolean
const onControl = event => event.target instanceof Element && event.target.closest("a, input, label, select, textarea, button:not(.rv-row-link)") !== null;

// Sorts, selects one row or ticks several, loads more, and becomes cards on a phone.
// DataTable :: DataTableProps a -> ReactElement
export const DataTable = ({ label, columns: allColumns, rows, rowKey, sort, defaultSort = null, onSortChange, onSelect, rowHref, selectedKey, checkedKeys, onCheck, checkLabel, openKey, renderOpen, groupBy, groupLabel, sectionBy, sectionLabel, density, stickyHead, fixed, renderCard, cardAction, hasMore = false, onMore, loadingMore = false, empty, className, id, style }) => {
  const { messages, locale, link: Link } = useRevers();
  const columns = allColumns.filter(c => c.only === undefined || rows.some(c.only));
  const [order, setOrder] = useControlled(sort, defaultSort, onSortChange);
  const [frame, overflows] = useOverflows();
  const phone = useBreakpoint() === "phone";
  const end = useNearEnd(hasMore && !loadingMore, () => onMore?.());
  const sorted = sortRows(rows, columns, order, locale);
  // In the order of the rows themselves, not of the sorted ones: a group keeps its place.
  const places = groupBy ? new Map(groupRows(rows, groupBy).map(([group], i) => [group, i])) : null;
  const groups = groupRows(sorted, groupBy).sort(([a], [b]) => (places?.get(a) ?? 0) - (places?.get(b) ?? 0));
  // nameOf :: (String, [a]) -> Node
  const nameOf = (group, inside) => (groupLabel ? groupLabel(group, inside) : group);
  // The section that starts with this group, if one does.
  // sectionAt :: Number -> Node
  const sectionAt = i => {
    // first :: Number -> String | Undefined
    const first = at => { const row = groups[at]?.[1][0]; return sectionBy && row !== undefined ? sectionBy(row) : undefined; };
    const section = first(i);
    if (section === undefined || section === first(i - 1)) return null;
    return <div className="rv-section">{sectionLabel ? sectionLabel(section) : section}</div>;
  };
  // sorts :: Column a -> Boolean
  const sorts = c => c.sortValue !== undefined || c.sortable === true;
  // A row keeps its key when the order changes.
  const keys = new Map(rows.map((row, i) => [row, rowKey(row, i)]));
  // keyOf :: a -> String
  const keyOf = row => keys.get(row) ?? "";
  const title = columns.find(c => c.isTitle) ?? columns[0];
  const all = Array.from(keys.values());
  const ticked = checkedKeys === undefined ? 0 : all.filter(key => checkedKeys.includes(key)).length;
  // boxOf :: a -> Node
  const boxOf = row => checkedKeys === undefined ? null : (
    <Checkbox aria-label={checkLabel ? messages.selectRow + " " + checkLabel(row) : messages.selectRow} checked={checkedKeys.includes(keyOf(row))} onChange={() => onCheck?.(checkAll(checkedKeys, [keyOf(row)]))} />
  );
  const more = hasMore ? <div className="rv-more" ref={end}>{loadingMore ? <Spinner /> : null}</div> : null;

  if (rows.length === 0 && empty) return <div className={className} id={id} style={style}>{empty}</div>;

  if (phone && renderCard) {
    const choices = columns.filter(sorts).flatMap(c => [
      { value: c.key + ":up", label: `${c.label}, ${messages.ascending}` },
      { value: c.key + ":down", label: `${c.label}, ${messages.descending}` }
    ]);
    return (
      <div className={cx("rv-cards", className)} id={id} style={style}>
        {choices.length > 0 ? (
          <Select
            hideLabel
            label={messages.sortBy}
            onChange={v => setOrder(v === "" ? null : { key: v.replace(/:(up|down)$/, ""), descending: v.endsWith(":down") })}
            options={choices}
            placeholder={messages.noSorting}
            value={order ? order.key + (order.descending ? ":down" : ":up") : ""}
          />
        ) : null}
        {groups.map(([group, inside], i) => (
          <Fragment key={group}>
            {sectionAt(i)}
            {groupBy ? <div className="rv-group">{nameOf(group, inside)}</div> : null}
            <ul aria-label={label}>
              {inside.map(row => {
                const key = keyOf(row);
                const card = renderCard(row);
                return (
                  <li className={cx(cardAction && "has-action", checkedKeys && "has-check", checkedKeys?.includes(key) && "is-checked")} key={key}>
                    {boxOf(row)}
                    {rowHref ? <Link className="rv-card-row" href={rowHref(row)}>{card}</Link>
                      : onSelect ? <button aria-pressed={selectedKey === undefined ? undefined : key === selectedKey} className="rv-card-row" onClick={() => onSelect(row)} type="button">{card}</button>
                        : <div className="rv-card-row">{card}</div>}
                    {cardAction ? cardAction(row) : null}
                  </li>
                );
              })}
            </ul>
          </Fragment>
        ))}
        {more}
      </div>
    );
  }

  // widthOf :: Column a -> Style
  const widthOf = c => ({ "--rv-col": c.width, "--rv-col-narrow": c.narrowWidth });
  // cellClass :: Column a -> String
  const cellClass = c => cx(c.align && `is-${c.align}`, c.hideBelow && `rv-col-${c.hideBelow}`, c === title && "is-title");
  return (
    <div className={cx("rv-table-frame", stickyHead && !overflows && "is-sticky", className)} id={id} ref={frame} style={style} {...(overflows ? { role: "group", "aria-label": label, tabIndex: 0 } : {})}>
      <table aria-label={label} className={cx("rv-table", density && `is-${density}`, fixed && "is-fixed", (onSelect || rowHref) && "is-clickable")}>
        <thead>
          <tr>
            {checkedKeys ? (
              <td className="rv-table-check">
                <Checkbox aria-label={messages.selectAll} checked={ticked > 0 && ticked === all.length} indeterminate={ticked > 0 && ticked < all.length} onChange={() => onCheck?.(checkAll(checkedKeys, all))} />
              </td>
            ) : null}
            {columns.map(c => {
              const active = order?.key === c.key;
              // A column without a name, for example of buttons, has no head.
              if (c.label === "" && c.header === undefined) return <td className={cellClass(c)} key={c.key} style={widthOf(c)} />;
              return (
                <th aria-sort={active ? (order?.descending ? "descending" : "ascending") : undefined} className={cellClass(c)} key={c.key} scope="col" style={widthOf(c)}>
                  {sorts(c) ? (
                    <button onClick={() => setOrder(nextSort(order, c.key))} type="button">
                      {c.header ?? c.label}
                      <Icon className={active ? "is-active" : undefined} name={active ? (order?.descending ? "chevron-down" : "chevron-up") : "chevrons-up-down"} size={14} />
                    </button>
                  ) : c.header ?? c.label}
                </th>
              );
            })}
          </tr>
        </thead>
        {groups.map(([group, inside], i) => (
          <tbody key={group}>
            {sectionAt(i) ? <tr className="rv-table-group is-section"><th scope="rowgroup">{sectionAt(i)}</th></tr> : null}
            {groupBy ? <tr className="rv-table-group"><th scope="rowgroup"><div className="rv-group">{nameOf(group, inside)}</div></th></tr> : null}
            {inside.map(row => {
              const key = keyOf(row);
              const open = renderOpen !== undefined && key === openKey;
              return (
                <Fragment key={key}>
                  <tr aria-selected={checkedKeys ? checkedKeys.includes(key) : selectedKey === undefined ? undefined : key === selectedKey} className={open ? "is-open" : undefined} onClick={onSelect ? event => { if (!onControl(event)) onSelect(row); } : undefined}>
                    {checkedKeys ? <td className="rv-table-check">{boxOf(row)}</td> : null}
                    {columns.map(c => {
                      const content = c.only === undefined || c.only(row) ? c.render(row) : null;
                      // The name of the row is a real link or button, for the keyboard.
                      const inside = c !== title ? content
                        : rowHref ? <Link className="rv-row-link" href={rowHref(row)}>{content}</Link>
                          : onSelect ? <button aria-expanded={renderOpen ? open : undefined} className="rv-row-link" type="button">{content}</button> : content;
                      return c === title ? <th className={cellClass(c)} key={c.key} scope="row">{inside}</th> : <td className={cellClass(c)} key={c.key}>{inside}</td>;
                    })}
                  </tr>
                  {open && renderOpen ? <tr className="rv-table-open"><td colSpan={columns.length + (checkedKeys ? 1 : 0)}>{renderOpen(row)}</td></tr> : null}
                </Fragment>
              );
            })}
          </tbody>
        ))}
      </table>
      {more}
    </div>
  );
};

// RowCardProps :: {
//   ...BaseProps,
//   -- Small, above the title.
//   meta :: Node | Undefined,
//   title :: Node,
//   -- To the right: the number it is about.
//   aside :: Node | Undefined,
//   children :: Node | Undefined
// }

// A row as a card, for `renderCard`.
// RowCard :: RowCardProps -> ReactElement
export const RowCard = ({ meta, title, aside, children, className, id, style }) => (
  <div className={cx("rv-rowcard", className)} id={id} style={style}>
    <div>
      {meta ? <small>{meta}</small> : null}
      <strong>{title}</strong>
      {children ? <div className="rv-rowcard-more">{children}</div> : null}
    </div>
    {aside ? <div className="rv-rowcard-aside">{aside}</div> : null}
  </div>
);
