import { StepChart } from "../index.js";
import { shots } from "../demo/data.js";

export default { title: "Charts/StepChart", component: StepChart, parameters: { span: 4, tone: "analysis" } };

const eventsOf = side => shots.filter(s => s.side === side).map((s, i) => ({ at: 4 + i * (side === "first" ? 5 : 8), amount: s.value }));
export const ExpectedGoals = {
  render: () => <StepChart formatX={x => x + "'"} formatY={y => y.toFixed(2)} height={260} label="Expected goals during the match" series={[{ id: "a", label: "FC Noordhaven", events: eventsOf("first") }, { id: "b", label: "SK Valmere", events: eventsOf("second") }]} until={67} xDomain={[0, 90]} xTicks={[0, 30, 60, 90]} />
};
