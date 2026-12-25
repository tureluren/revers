import { Button, IconButton } from "../index.js";

export default { title: "Controls/Button", component: Button, parameters: { span: 8, also: ["IconButton"] } };

export const Variants = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <Button variant="primary">View match</Button>
      <Button variant="strong">Compare</Button>
      <Button>Cancel</Button>
      <Button variant="danger">Delete</Button>
      <Button download="matches.csv" href="data:text/csv,Match" icon="download" size="large" variant="primary">Export</Button>
      <Button size="small" variant="strong">Small</Button>
      <Button disabled>Not available</Button>
      <Button disabledReason="Choose a player first">Transfer</Button>
      <Button loading variant="primary">Saving</Button>
      <IconButton icon="search" label="Search" />
      <IconButton icon="plus" label="Add" />
    </div>
  )
};

export const Playground = { args: { children: "View match", variant: "primary", size: "medium", disabled: false, loading: false } };
