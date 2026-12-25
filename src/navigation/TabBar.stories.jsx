import { useState } from "react";
import { TabBar } from "../index.js";

export default { title: "Navigation/TabBar", component: TabBar, parameters: { span: 8, tone: "range" } };

const Demo = () => {
  const [tab, setTab] = useState("match");
  return <TabBar active={tab} label="Pages" onChange={setTab} tabs={["market", "match", "table", "player"].map(id => ({ id, label: id[0]?.toUpperCase() + id.slice(1) }))} />;
};
export const Pages = { render: () => <Demo /> };
