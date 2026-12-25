import { Button, IconButton, Menu, Popover, Tooltip } from "../index.js";

export default { title: "Feedback/Tooltip", component: Tooltip, parameters: { span: 4, also: ["Popover", "Menu"] } };

export const Three = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <Tooltip content="How many goals these chances yield on average."><Button>Hover me</Button></Tooltip>
      <Popover content="A small plane with more explanation." label="More"><Button>Press me</Button></Popover>
      <Menu
        items={[
          { label: "Copy", icon: "copy", onSelect: () => undefined },
          { label: "Export", icon: "download", onSelect: () => undefined },
          { label: "Delete", icon: "trash", danger: true, onSelect: () => undefined }
        ]}
        label="Actions"
      >
        <IconButton icon="ellipsis" label="Actions" />
      </Menu>
    </div>
  )
};
