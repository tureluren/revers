import { useState } from "react";
import { StateBars } from "../index.js";

export default { title: "Charts/StateBars", component: StateBars, parameters: { span: 12, tone: "market" } };

const PARTS = [{ id: "ready", label: "Ready", color: "var(--rv-green)" }, { id: "late", label: "Late", color: "var(--rv-orange)" }, { id: "none", label: "Not started", color: "#fff" }];
const TOTALS = [4, 9, 14, 22, 31, 18, 6, 0, 0, 3, 12, 25, 34, 28, 15, 7];
const BARS = TOTALS.map((n, i) => ({ key: String(i), name: `${8 + i}:00 – ${9 + i}:00`, shaded: i === 7 || i === 8, values: i < 10 ? { ready: Math.round(n * 0.7), late: n - Math.round(n * 0.7) } : { ready: Math.round(n * 0.4), none: n - Math.round(n * 0.4) } }));

// Around now: what is done on the left, what is to come on the right.
const AroundNow = () => {
  const [key, setKey] = useState(null);
  return <StateBars bars={BARS} emptyLabel="nothing" label="Orders per hour" marker={{ at: 10, label: "now" }} onSelect={setKey} parts={PARTS} selectedKey={key} shadedLabel="closed" sides={["Done: was it on time?", "To come: is it ready?"]} ticks={[{ at: 0, label: "08:00" }, { at: 8, label: "16:00" }, { at: 16, label: "24:00" }]} />;
};

export const PerHour = { render: () => <AroundNow /> };
