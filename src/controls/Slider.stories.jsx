import { useState } from "react";
import { Slider } from "../index.js";

export default { title: "Controls/Slider", component: Slider, parameters: { span: 4, tone: "market" } };

const Demo = () => {
  const [value, setValue] = useState(60);
  return <Slider format={v => v + "%"} label="Minimum possession" onChange={setValue} value={value} />;
};
export const Possession = { render: () => <Demo /> };
