import { RadarChart } from "../index.js";

export default { title: "Charts/RadarChart", component: RadarChart, parameters: { span: 6 } };

const axes = [{ id: "total", label: "Total" }, { id: "squad", label: "Squad" }, { id: "keeper", label: "Goalkeepers" }, { id: "defence", label: "Defence" }, { id: "midfield", label: "Midfield" }, { id: "attack", label: "Attack" }];

export const TwoTeams = {
  render: () => (
    <RadarChart
      axes={axes}
      label="Profile of both teams"
      series={[
        { label: "FC Noordhaven", side: "first", values: { total: 88, squad: 69, keeper: 61, defence: 70, midfield: 70, attack: 72 } },
        { label: "SK Valmere", side: "second", values: { total: 83, squad: 71, keeper: 80, defence: 69, midfield: 70, attack: null } }
      ]}
    />
  )
};
