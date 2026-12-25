import { Timeline } from "../index.js";
import { matchEvents, pressure } from "../demo/data.js";

export default { title: "Charts/Timeline", component: Timeline, parameters: { span: 12, tone: "match" } };

export const Match = {
  render: () => <Timeline domain={[0, 90]} events={matchEvents} label="Minute of the match" names={["Noordhaven presses", "Valmere presses"]} ticks={[0, 15, 30, 45, 60, 75, 90]} until={67} values={pressure} />
};
