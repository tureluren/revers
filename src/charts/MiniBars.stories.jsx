import { MiniBars } from "../index.js";

export default { title: "Charts/MiniBars", component: MiniBars, parameters: { span: 4 } };

export const PerHour = { render: () => <MiniBars label="Visitors per hour, today" values={[2, 4, 3, 0, 0, 7, 12, 18, 14, 16, 21, 19, 9]} /> };

const VISITORS = [2, 4, 3, 0, 0, 7, 12, 18, 14, 16, 21, 19];

export const WithNames = { render: () => <MiniBars aside="116 today" axis={["08:00", "14:00", "last hour"]} caption="Visitors per hour" height={56} label="Visitors per hour, today" names={VISITORS.map((_, i) => `${8 + i}:00 – ${9 + i}:00`)} values={VISITORS} /> };

export const SwitchedOff = { render: () => <MiniBars axis={["08:00", "last hour"]} caption="Pages per hour" height={56} label="Pages per hour" names={VISITORS.map((_, i) => `${8 + i}:00 – ${9 + i}:00`)} off={VISITORS.map(n => n === 0)} offLabel="switched off" values={VISITORS} /> };
