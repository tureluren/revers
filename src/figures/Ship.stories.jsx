import { useState } from "react";
import { IconButton, Sea, SegmentedControl, Ship, ShipLoad, ShipPart, Surface, Switch } from "../index.js";

// ::types ../icons/paths.js

export default { title: "Figures/Ship", component: Ship, parameters: { span: 12 } };

// LOAD :: [{ title :: String, icon :: IconName }]
const LOAD = [{ title: "Website", icon: "layout-dashboard" }, { title: "Planner", icon: "calendar" }, { title: "Storage", icon: "database" }, { title: "Queue", icon: "layers" }, { title: "Mail", icon: "mail" }];

// LINKS :: [SeaLink]
const LINKS = [{ from: "garage", to: "office-Storage" }, { from: "garage", to: "office-Queue" }, { from: "attic", to: "office-Storage", intent: "negative" }];

// Fleet :: () -> ReactElement
const Fleet = () => {
  const [view, setView] = useState("top");
  const [linked, setLinked] = useState(true);
  const [picked, setPicked] = useState("Planner");
  return (
    <Surface actions={<><Switch checked={linked} label="Connections" onChange={setLinked} /><SegmentedControl label="View" onChange={setView} options={[{ value: "top", label: "From above" }, { value: "side", label: "From the side" }]} small value={view} /></>} title="Machines" tone="market">
      <Sea label="Machines and what they run" links={linked ? LINKS : []} view={view === "side" ? "side" : "top"}>
        <Ship actions={<IconButton icon="ellipsis" label="Office menu" size="small" variant="bare" />} busy flag footer={<><span>Planning · for 12 s</span><span>46 °C</span></>} id="office" status="Healthy" title="Office">
          {LOAD.map(({ title, icon }) => <ShipLoad checked={picked === title} icon={icon} id={`office-${title}`} key={title} label={`${title} on Office`} onClick={() => setPicked(title)} title={title} />)}
        </Ship>
        <Ship footer="36 °C" id="garage" intent="warning" status="0 of 1 runs" title="Garage"><ShipLoad icon="download" intent="negative" label="Importer on Garage, stopped" note="stopped" title="Importer" /><ShipLoad busy disabled icon="server" intent="warning" label="Backup on Garage, moves to Office" note="to Office" title="Backup" /></Ship>
        <Ship id="attic" intent="neutral" status="Offline" title="Attic" />
      </Sea>
    </Surface>
  );
};

export const Harbour = { render: () => <Fleet /> };

// One ship, with everything about what it carries.
export const Large = {
  render: () => (
    <Surface title="Office" tone="market">
      <Sea label="Office and what it runs">
        <Ship busy footer="Importing · for 12 s" large status="Healthy · 4 of 4 run" title="Office">
          <ShipPart actions={<IconButton icon="ellipsis" label="Importer menu" size="small" variant="bare" />} busy icon="download" intent="positive" note="From three sources" status="Working · 2 hours" title="Importer" wide>1,240 of 2,000 rows today</ShipPart>
          <ShipPart icon="layout-dashboard" intent="positive" note="This page" status="Runs · 2 hours" title="Website" />
          <ShipPart icon="calendar" intent="positive" note="Plans the work" status="Ready · 2 hours" title="Planner" />
          <ShipPart icon="mail" intent="warning" note="Sends the mail" status="Starting" title="Mail" />
        </Ship>
      </Sea>
    </Surface>
  )
};
