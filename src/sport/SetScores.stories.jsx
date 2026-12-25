import { SetScores } from "../index.js";

export default { title: "Sport/SetScores", component: SetScores, parameters: { span: 6, tone: "clay" } };

export const Match = { render: () => <SetScores label="Score per set" names={["Vermeer", "Lindqvist"]} sets={[{ first: 7, second: 6, tiebreak: 4 }, { first: 3, second: 6 }, { first: 6, second: 2 }]} /> };
