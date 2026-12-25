import { useState } from "react";
import { MultiSelect, Select } from "../index.js";

export default { title: "Controls/Select", component: Select, parameters: { span: 4, also: ["MultiSelect"] } };

const OPTIONS = ["First division", "Second division", "Cup", "Women's league", "Youth league"].map(l => ({ value: l, label: l }));
const Demo = () => {
  const [one, setOne] = useState("First division");
  const [more, setMore] = useState(["Cup"]);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Select label="Competition" onChange={setOne} options={OPTIONS} value={one} />
      <MultiSelect label="Also show" onChange={setMore} options={OPTIONS} placeholder="Find" values={more} />
    </div>
  );
};
export const OneAndMore = { render: () => <Demo /> };
