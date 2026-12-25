import { StatusDot, Tag } from "../index.js";

export default { title: "Figures/Tag", component: Tag, parameters: { span: 6, also: ["StatusDot"] } };

export const Labels = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
      <Tag>Cup</Tag><Tag intent="positive" strong>Live</Tag><Tag intent="positive">Reliable</Tag><Tag intent="warning">Provisional</Tag><Tag intent="negative">Cancelled</Tag><Tag icon="shield" intent="info">Protected</Tag><Tag onRemove={() => undefined}>Belgium</Tag>
      <StatusDot intent="positive">Online</StatusDot><StatusDot busy intent="info">Working</StatusDot>
    </div>
  )
};
