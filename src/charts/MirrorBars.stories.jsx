import { MirrorBars } from "../index.js";

export default { title: "Charts/MirrorBars", component: MirrorBars, parameters: { span: 6 } };

// streak :: (Number, Number) -> MirrorHalf
const streak = (now, record) => ({ parts: [{ value: now }], of: record, note: `record ${record}` });
// scorer :: (String, Number, Number) -> MirrorHalf
const scorer = (title, goals, assists) => ({ title, parts: [{ value: goals, text: String(goals), label: "Goals" }, { value: assists, text: String(assists), label: "Assists" }] });

export const Streaks = {
  render: () => <MirrorBars items={[{ key: "scored", label: "Scored in a row", first: streak(1, 21), second: streak(2, 10) }, { key: "won", label: "Won in a row", first: streak(0, 8), second: streak(2, 3) }]} label="Streaks" />
};
export const GoalsAndAssists = {
  render: () => <MirrorBars items={[{ key: "1", first: scorer("J. Peeters", 11, 4), second: scorer("L. Maes", 9, 5) }, { key: "2", first: scorer("T. Claes", 4, 1), second: null }]} label="Goals and assists" size="large" />
};
