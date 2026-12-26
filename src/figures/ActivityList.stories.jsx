import { ActivityList, ActivityRow, IconButton, Menu, Text } from "../index.js";

export default { title: "Figures/ActivityList", component: ActivityList, parameters: { span: 6 } };

export const Services = {
  render: () => (
    <ActivityList title="Services">
      <ActivityRow
        actions={<Menu items={[{ label: "Restart", icon: "refresh-cw", onSelect: () => undefined }]} label="Actions of the importer"><IconButton icon="ellipsis" label="Actions of the importer" size="small" variant="bare" /></Menu>}
        busy
        icon="download"
        intent="positive"
        note="Every hour"
        status="Working"
        title="Importer"
      >
        <Text variant="small">Reads the results of round 12</Text>
      </ActivityRow>
      <ActivityRow icon="database" intent="positive" note="The database" status="Runs for 3 hours" title="Storage" />
      <ActivityRow icon="mail" intent="negative" note="The server does not answer" status="Stopped" title="Mail" />
    </ActivityList>
  )
};
