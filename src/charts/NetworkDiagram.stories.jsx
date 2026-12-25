import { useState } from "react";
import { NetworkDiagram } from "../index.js";

export default { title: "Charts/NetworkDiagram", component: NetworkDiagram, parameters: { span: 8 } };

const NODES = [
  { id: "api", title: "API", lines: ["2 requests per second"], intent: "positive", status: "online", row: 0 },
  { id: "db", title: "Database", lines: ["12 GB"], intent: "positive", status: "online", row: 1 },
  { id: "queue", title: "Queue", lines: ["341 waiting"], intent: "warning", status: "busy", row: 1 },
  { id: "copy", title: "Copy", lines: ["last seen 09:12"], intent: "negative", status: "offline", row: 2 }
];
const Demo = () => {
  const [selected, setSelected] = useState("api");
  return (
    <NetworkDiagram
      label="Parts of the system"
      links={[{ from: "api", to: "db" }, { from: "api", to: "queue" }, { from: "db", to: "copy", broken: true }]}
      nodes={NODES.map(n => ({ ...n, selected: n.id === selected }))}
      onSelect={setSelected}
    />
  );
};
export const System = { render: () => <Demo /> };
