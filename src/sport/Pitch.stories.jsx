import { Pitch } from "../index.js";
import { shots } from "../demo/data.js";

export default { title: "Sport/Pitch", component: Pitch, parameters: { span: 8, tone: "match" } };

export const Shots = { render: () => <Pitch label="Shots of both teams" shots={shots} /> };
