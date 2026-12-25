import { Compare } from "../index.js";
import { compareItems } from "../demo/data.js";

export default { title: "Charts/Compare", component: Compare, parameters: { span: 4 } };

export const TwoParties = { render: () => <Compare items={compareItems} names={["FC Noordhaven", "SK Valmere"]} /> };
