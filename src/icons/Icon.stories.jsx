import { Icon, Tooltip } from "../index.js";
import { ICONS } from "./paths.js";

export default { title: "Layout/Icon", component: Icon, parameters: { span: 4, tone: "analysis" } };

// names :: [Any]
const names = Object.keys(ICONS);

export const Some = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>{names.filter((_, i) => i % 6 === 0).map(n => <Icon key={n} name={n} size={24} />)}</div>
};

export const All = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{names.map(n => <Tooltip content={n} key={n}><span aria-label={n} role="img" style={{ padding: 8 }}><Icon name={n} size={24} /></span></Tooltip>)}</div>
};
