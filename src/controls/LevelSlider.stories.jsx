import { useState } from "react";
import { LevelSlider, LevelTag } from "../index.js";

export default { title: "Controls/LevelSlider", component: LevelSlider, parameters: { span: 4 } };

const LEVELS = ["can wait", "low", "normal", "high", "urgent"];
const Demo = ({ label, start, compact }) => {
  const [value, setValue] = useState(start);
  return <LevelSlider compact={compact} label={label} levels={LEVELS} onChange={setValue} value={value} />;
};
export const Priorities = { render: () => <div style={{ display: "grid", gap: 16 }}><Demo label="Scores" start={5} /><Demo label="Line-ups" start={3} /><Demo label="Photos" start={1} /></div> };
export const Compact = { render: () => <Demo compact label="Scores" start={4} /> };
export const ToRead = { render: () => <div style={{ display: "grid", gap: 8, justifyItems: "start" }}>{LEVELS.map((l, i) => <LevelTag key={l} levels={LEVELS} value={i + 1} />)}</div> };
