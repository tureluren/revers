import { MarginBar } from "../index.js";

export default { title: "Charts/MarginBar", component: MarginBar, parameters: { span: 6 } };

export const Ratings = {
  render: () => <MarginBar center={50} centerLabel="average player" items={[{ label: "Overall", value: 72, margin: 4 }, { label: "Clay", value: 81, margin: 6, note: "48 matches" }, { label: "Grass", value: 55, margin: 14, note: "6 matches" }]} />
};
export const Effects = {
  render: () => <MarginBar center={0} centerLabel="average referee" items={[{ label: "Home advantage", value: 0.03, margin: 0.05, low: -0.2, high: 0.2, text: "+0.03 ± 0.05" }, { label: "Cards per match", value: 0.9, margin: 0.4, low: -2, high: 2, text: "+0.9 ± 0.4" }]} />
};
