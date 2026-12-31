import { useState } from "react";
import { CheckboxGroup, Radio, Switch } from "../index.js";

export default { title: "Controls/Switch", component: Switch, parameters: { span: 12, also: ["Checkbox", "CheckboxGroup", "Radio"] } };

const Demo = () => {
  const [live, setLive] = useState(true);
  const [kinds, setKinds] = useState(["goals", "cards"]);
  const [per, setPer] = useState("match");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 64px" }}>
      <div style={{ display: "grid" }}>
        <Switch checked={live} label="Update live" onChange={setLive} title="New scores come in by themselves" />
        <Switch checked={!live} description="Only when the app is open" label="Alert for a goal" onChange={v => setLive(!v)} />
        <Switch checked={false} disabled label="Not available" onChange={() => undefined} />
      </div>
      <CheckboxGroup help="Nothing ticked: everything" label="Show" onChange={setKinds} options={[{ value: "goals", label: "Goals" }, { value: "cards", label: "Cards" }, { value: "subs", label: "Substitutions", description: "Also at half-time" }]} values={kinds} />
      <Radio label="Count" onChange={setPer} options={[{ value: "match", label: "Per match" }, { value: "90", label: "Per 90 minutes" }, { value: "all", label: "Total" }]} value={per} />
    </div>
  );
};
export const Choices = { render: () => <Demo /> };
