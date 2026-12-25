import { DivergingBar } from "../index.js";

export default { title: "Charts/DivergingBar", component: DivergingBar, parameters: { span: 4, tone: "lists" } };

export const Sectors = {
  render: () => <DivergingBar items={[["Energy", 2.46], ["Banks", 1.74], ["Technology", 1.38], ["Care", -0.64], ["Industry", -0.82], ["Food", -1.21]].map(([label, value]) => ({ label: String(label), value: Number(value) }))} />
};
