import { Scoreboard } from "../index.js";

export default { title: "Figures/Scoreboard", component: Scoreboard, parameters: { span: 12, tone: "match" } };

export const Live = {
  render: () => <Scoreboard first={{ name: "FC Noordhaven", note: "1st in the table", score: 2 }} second={{ name: "SK Valmere", note: "2nd in the table", score: 1 }} status="67'" />
};

export const ToCome = {
  render: () => <Scoreboard first={{ name: "Halewijk" }} second={{ name: "Westmeer" }} status="Saturday, 18:15" />
};
