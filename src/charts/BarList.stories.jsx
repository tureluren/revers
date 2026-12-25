import { BarList, ShareBar } from "../index.js";

export default { title: "Charts/BarList", component: BarList, parameters: { span: 4, tone: "range", also: ["ShareBar"] } };

export const TopFive = {
  render: () => <BarList items={[{ label: "FC Noordhaven", value: 35 }, { label: "SK Valmere", value: 32 }, { label: "VV Drieburg", value: 29 }, { label: "Zandrecht", value: 29 }, { label: "Sparta Lind", value: 28 }]} />
};

export const Chances = {
  render: () => <ShareBar label="Chances" parts={[{ label: "Home", value: 0.48 }, { label: "Draw", value: 0.27 }, { label: "Away", value: 0.25 }]} />
};
