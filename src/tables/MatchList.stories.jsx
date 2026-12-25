import { MatchList } from "../index.js";
import { matches } from "../demo/data.js";

export default { title: "Tables/MatchList", component: MatchList, parameters: { span: 4, tone: "lists" } };

export const Results = { render: () => <MatchList label="Results of FC Noordhaven" matches={matches} /> };
