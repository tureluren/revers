import { RatingBadge } from "../index.js";

export default { title: "Figures/RatingBadge", component: RatingBadge, parameters: { span: 6 } };

export const Scale = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}><RatingBadge large title="Rating" value={88} />{[12, 34, 55, 71, 93].map(v => <RatingBadge key={v} title="Rating" value={v} />)}<RatingBadge title="Provisional" uncertain value={64} /><RatingBadge title="Rating" value={null} /></div>
};
