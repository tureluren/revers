import { useState } from "react";
import { StatusGrid } from "../index.js";

export default { title: "Tables/StatusGrid", component: StatusGrid, parameters: { span: 8 } };

const COLUMNS = [{ key: "games", label: "Games", align: "right" }, { key: "scores", label: "Scores" }, { key: "lineups", label: "Line-ups", short: "Line." }, { key: "photos", label: "Photos" }];
const done = { text: "✓", intent: "positive", title: "all of them" };
const later = { text: "–", intent: "neutral", title: "not yet" };
const ROWS = [
  { key: "mon", label: "Mon 12", note: "today", current: true, cells: { games: { text: "14" }, scores: later, lineups: { text: "6 to go", short: "6", intent: "info", share: 0.57, title: "8 of 14, 6 in the queue" }, photos: later } },
  { key: "sun", label: "Sun 11", href: "#sunday", cells: { games: { text: "38" }, scores: done, lineups: done, photos: { text: "3 missing", short: "3", intent: "warning", title: "35 of 38", href: "#photos" } } },
  { key: "sat", label: "Sat 10", cells: { games: { text: "52" }, scores: done, lineups: done, photos: done } }
];

export const PerDay = { render: () => <StatusGrid columns={COLUMNS} corner="Day" label="Is everything in" rows={ROWS} /> };

// Older :: () -> ReactElement
const Older = () => {
  const [count, setCount] = useState(14);
  const rows = Array.from({ length: count }, (_, i) => ({ ...ROWS[i === 0 ? 0 : 1 + (i % 2)], key: String(i), label: "Day " + String(100 - i) }));
  return <StatusGrid columns={COLUMNS} corner="Day" hasMore={count < 100} label="Is everything in, further back" maxHeight={300} onMore={() => setCount(count + 14)} rows={rows} />;
};

export const FurtherBack = { render: () => <Older /> };
