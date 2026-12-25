import { LegList } from "../index.js";
import { legs } from "../demo/data.js";

export default { title: "Sport/LegList", component: LegList, parameters: { span: 4, tone: "lists" } };

export const Match = { render: () => <LegList legs={legs} names={["De Wael", "Hartog"]} /> };
