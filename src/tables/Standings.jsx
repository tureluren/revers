import { cx } from "../core/cx.js";
import { useNumber, useRevers } from "../core/provider.jsx";
import { FormGuide } from "../figures/FormGuide.jsx";
import { DataTable } from "./DataTable.jsx";

// StandingRow :: {
//   id :: String,
//   name :: String,
//   rank :: Number,
//   won :: Number,
//   drawn :: Number,
//   lost :: Number,
//   goalsFor :: Number,
//   goalsAgainst :: Number,
//   points :: Number,
//   -- The newest one last.
//   form :: [Result] | Undefined
// }

// StandingsProps :: {
//   ...BaseProps,
//   label :: String,
//   rows :: [StandingRow],
//   selectedId :: String | Undefined,
//   onSelect :: (String -> ()) | Undefined,
//   rowHref :: (String -> String) | Undefined,
//   density :: Density | Undefined,
//   -- More columns, before the points, for example the strength of a team.
//   extra :: [Column StandingRow] | Undefined
// }

// A league table with form and a bar for the points.
// Standings :: StandingsProps -> ReactElement
export const Standings = ({ label, rows, selectedId, onSelect, rowHref, density, extra = [], className, id, style }) => {
  const { messages: m } = useRevers();
  const number = useNumber();
  const most = Math.max(1, ...rows.map(r => r.points));
  // count :: (String, String, StandingRow -> Number) -> Column StandingRow
  const count = (key, text, value) =>
    ({ key, label: text, align: "right", render: r => number(value(r)), sortValue: value, hideBelow: "phone" });
  // columns :: [Column StandingRow]
  const columns = [
    { key: "rank", label: "#", align: "right", render: r => <strong>{r.rank}</strong>, sortValue: r => r.rank },
    { key: "name", label: m.team, isTitle: true, render: r => r.name, sortValue: r => r.name },
    { ...count("played", m.played, r => r.won + r.drawn + r.lost), hideBelow: undefined },
    count("won", m.wonShort, r => r.won),
    count("drawn", m.drawnShort, r => r.drawn),
    count("lost", m.lostShort, r => r.lost),
    { key: "goals", label: m.goals, align: "right", render: r => `${r.goalsFor}–${r.goalsAgainst}`, sortValue: r => r.goalsFor, hideBelow: "tablet" },
    { key: "difference", label: m.difference, align: "right", render: r => number(r.goalsFor - r.goalsAgainst, { signed: true }), sortValue: r => r.goalsFor - r.goalsAgainst, hideBelow: extra.length > 0 ? "phone" : undefined },
    ...(rows.some(r => r.form) ? [{ key: "form", label: m.form, render: r => <FormGuide results={r.form ?? []} />, hideBelow: "tablet" }] : []),
    ...extra,
    { key: "points", label: m.points, width: "120px", render: r => <span className="rv-points" style={{ width: `${40 + (r.points / most) * 60}%` }}>{number(r.points)}</span>, sortValue: r => r.points }
  ];
  return (
    <DataTable
      className={cx("rv-standings", className)}
      columns={columns}
      density={density ?? "compact"}
      id={id}
      label={label}
      onSelect={onSelect ? r => onSelect(r.id) : undefined}
      rowHref={rowHref ? r => rowHref(r.id) : undefined}
      rowKey={r => r.id}
      rows={rows}
      selectedKey={selectedId}
      style={style}
    />
  );
};
