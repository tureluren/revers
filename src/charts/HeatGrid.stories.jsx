import { HeatGrid } from "../index.js";

export default { title: "Charts/HeatGrid", component: HeatGrid, parameters: { span: 6 } };

const rows = [["Noordhaven", [62, 27, 9, 2]], ["Valmere", [30, 41, 21, 8]], ["Oostrand", [7, 24, 43, 26]], ["Duinberg", [1, 8, 27, 64]]];

export const ChancePerPlace = {
  render: () => <HeatGrid columns={["1", "2", "3", "4"]} corner="Club" format={v => `${v}%`} label="Chance per place" rows={rows.map(([name, values], i) => ({ key: String(name), label: String(name), values: [values].flat().map(Number), marked: i }))} />
};
