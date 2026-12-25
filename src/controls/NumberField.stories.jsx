import { useState } from "react";
import { NumberField } from "../index.js";

export default { title: "Controls/NumberField", component: NumberField, parameters: { span: 4 } };

const Demo = () => {
  const [count, setCount] = useState(5);
  const [stake, setStake] = useState(2.5);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <NumberField label="Last matches" max={20} min={1} onChange={setCount} value={count} />
      <NumberField help="In steps of 0.5" label="Stake" min={0} onChange={setStake} step={0.5} unit="%" value={stake} />
    </div>
  );
};
export const Amounts = { render: () => <Demo /> };
