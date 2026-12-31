import { useState } from "react";
import { Button, Feed } from "../index.js";

export default { title: "Figures/Feed", component: Feed, parameters: { span: 6 } };

const LINES = [
  { title: "Round 12", note: "8 results", aside: "Results" },
  { title: "Vermeer – Lindqvist", note: "3 sets", aside: "Tennis" },
  { title: "Squad of Northport", href: "#squad", note: "26 players", aside: "Players" }
];

// Lines :: () -> ReactElement
const Lines = () => {
  const [count, setCount] = useState(3);
  const items = Array.from({ length: Math.min(count, 5) }, (_, i) => ({ key: String(count - i), time: `20:14:${String((count - i) % 60).padStart(2, "0")}`, ...LINES[(count - i) % 3] }));
  return <div style={{ display: "grid", gap: 16 }}><Feed items={items} label="Just in" /><Button onClick={() => setCount(count + 1)}>Add a line</Button></div>;
};

export const JustIn = { render: () => <Lines /> };
