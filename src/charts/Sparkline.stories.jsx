import { Sparkline } from "../index.js";
import { walk } from "../demo/data.js";

export default { title: "Charts/Sparkline", component: Sparkline, parameters: { span: 4 } };

export const Month = { render: () => <Sparkline label="Last month" values={walk(6, 30, 50, 6, 0.1)} width={200} /> };
