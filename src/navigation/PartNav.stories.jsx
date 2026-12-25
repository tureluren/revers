import { useState } from "react";
import { NumberField, PartNav, Text } from "../index.js";

export default { title: "Navigation/PartNav", component: PartNav, parameters: { span: 12 } };

const Rules = () => {
  const [part, setPart] = useState("squad");
  const [size, setSize] = useState(20);
  return (
    <PartNav
      active={part}
      label="Rules of the game"
      onChange={setPart}
      parts={[
        { key: "squad", label: "Squad", state: "saved", intent: "positive" },
        { key: "points", label: "Points", state: "missing", intent: "warning" },
        { key: "transfers", label: "Transfers", state: "not in this game" }
      ]}
    >
      {part === "squad" ? <NumberField label="Players in a squad" max={30} min={1} onChange={setSize} value={size} /> : <Text muted>Nothing filled in yet.</Text>}
    </PartNav>
  );
};

export const Form = { render: () => <Rules /> };
