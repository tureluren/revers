import { PlayerMarker } from "../index.js";

export default { title: "Figures/PlayerMarker", component: PlayerMarker, parameters: { span: 4 } };

export const Two = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}><PlayerMarker name="Verhoeven" note="Midfield" number={10} /><PlayerMarker name="Lindqvist" note="Striker" number={9} side="second" /></div>
};
