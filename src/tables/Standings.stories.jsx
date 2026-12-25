import { useState } from "react";
import { Standings } from "../index.js";
import { standings } from "../demo/data.js";

export default { title: "Tables/Standings", component: Standings, parameters: { span: 8 } };

const Demo = () => {
  const [club, setClub] = useState("FC Noordhaven");
  return <Standings label="First division" onSelect={setClub} rows={standings} selectedId={club} />;
};
export const League = { render: () => <Demo /> };
export const Strength = {
  render: () => <Standings extra={[{ key: "strength", label: "Strength", align: "right", render: r => 80 - r.rank * 2, sortValue: r => -r.rank }]} label="First division with strength" rows={standings} />
};
