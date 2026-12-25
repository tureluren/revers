import { SetOverview } from "../index.js";
import { sets } from "../demo/data.js";

export default { title: "Sport/SetOverview", component: SetOverview, parameters: { span: 4, tone: "lists" } };

export const ThreeSets = { render: () => <SetOverview sets={sets} /> };
