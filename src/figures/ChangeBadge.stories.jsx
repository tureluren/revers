import { ChangeBadge } from "../index.js";

export default { title: "Figures/ChangeBadge", component: ChangeBadge, parameters: { span: 4 } };

export const UpAndDown = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}><ChangeBadge percent value={0.0241} /><ChangeBadge percent value={-0.0186} /><ChangeBadge percent value={0} /><ChangeBadge bare value={12} /><ChangeBadge bare value={-7} /></div>
};
