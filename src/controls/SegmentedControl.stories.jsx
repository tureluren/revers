import { useState } from "react";
import { SegmentedControl } from "../index.js";

export default { title: "Controls/SegmentedControl", component: SegmentedControl, parameters: { span: 4, tone: "pitch" } };

const Demo = () => {
  const [value, setValue] = useState("1M");
  return <SegmentedControl label="Period" onChange={setValue} options={["1D", "1W", "1M", "1Y"].map(v => ({ value: v, label: v }))} value={value} />;
};
export const Period = { render: () => <Demo /> };
