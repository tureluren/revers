import { Court } from "../index.js";
import { courtPoints } from "../demo/data.js";

export default { title: "Sport/Court", component: Court, parameters: { span: 4, tone: "clay" } };

export const PointsWon = { render: () => <Court label="Where points were won" points={courtPoints} /> };
