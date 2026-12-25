import { Stat } from "../index.js";

export default { title: "Figures/Stat", component: Stat, parameters: { span: 6, tone: "range" } };

export const Season = {
  render: () => <Stat items={[{ label: "Points", value: 37 }, { label: "Won", value: 11 }, { label: "Drawn", value: 4 }, { label: "Lost", value: 2 }, { label: "Goals", value: "35–13" }]} />
};
