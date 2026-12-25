import { useState } from "react";
import { Lineup, TeamSheet } from "../index.js";
import { noordhaven, valmere } from "../demo/data.js";

export default { title: "Sport/Lineup", component: Lineup, parameters: { span: 12, tone: "pitch", also: ["TeamSheet", "LineupEvents"] } };

const SCALE = { min: 5, max: 9, digits: 1 };
const Demo = () => {
  const [selected, setSelected] = useState("n10");
  return <Lineup first={noordhaven} label="Line-ups of Noordhaven and Valmere" onSelect={setSelected} ratingScale={SCALE} second={valmere} selected={selected} />;
};
export const TwoTeams = { render: () => <Demo /> };

export const Quiet = { parameters: { tone: "plain" }, render: () => <Lineup bench="used" dense first={noordhaven} label="Line-ups, quiet" marks={["goal", "red"]} ratingScale={SCALE} second={valmere} /> };

export const OneTeam = { render: () => <Lineup first={noordhaven} label="Line-up of Noordhaven" lists={false} ratingScale={SCALE} /> };

export const AsAList = { render: () => <TeamSheet ratingScale={SCALE} team={noordhaven} /> };
