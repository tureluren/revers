import { ResultBars } from "../index.js";

export default { title: "Charts/ResultBars", component: ResultBars, parameters: { span: 6, tone: "match" } };

const margins = [3, 3, 2, 0, 1, 3, 0, 0, 2, -1, -1, 3, 1, 1, 1, 0, 1];
export const Season = {
  render: () => <ResultBars items={margins.map((m, i) => ({ label: String(i + 1), margin: m, result: m > 0 ? "win" : m < 0 ? "loss" : "draw" }))} label="Result per matchday" note="Higher is a bigger difference" />
};
