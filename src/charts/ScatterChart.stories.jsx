import { ScatterChart } from "../index.js";

export default { title: "Charts/ScatterChart", component: ScatterChart, parameters: { span: 6 } };

const clubs = [["Noordhaven", -4, 88], ["Valmere", 9, 83], ["Oostrand", -11, 79], ["Duinberg", 2, 91], ["Meerdijk", -7, 74], ["Kastelburg", 5, 70], ["Westkerk", 12, 77], ["Hoogveld", 0, 82]];
const points = clubs.map(([label, x, y], i) => ({ id: String(label), label: String(label), x: Number(x), y: Number(y), side: i === 0 ? "first" : i === 1 ? "second" : undefined }));

export const StrengthAndStyle = { render: () => <ScatterChart ends={["Defensive", "Attacking"]} formatX={x => `${x}%`} label="Strength and style of all clubs" middle={0} points={points} xLabel="Style" yLabel="Strength" /> };
