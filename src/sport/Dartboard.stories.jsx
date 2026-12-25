import { Dartboard } from "../index.js";
import { darts } from "../demo/data.js";

export default { title: "Sport/Dartboard", component: Dartboard, parameters: { span: 4, tone: "darts" } };

export const EveryDart = { render: () => <Dartboard darts={darts} label="Where the darts landed" /> };
