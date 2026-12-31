import { Countdown } from "../index.js";

export default { title: "Feedback/Countdown", component: Countdown, parameters: { span: 4, tone: "market" } };

const start = Date.now();

export const NextRound = {
  render: () => (
    <div style={{ display: "grid", gap: 20 }}>
      <Countdown from={start - 240_000} label="Next draw" until={start + 60_000} />
      <Countdown from={start - 600_000} label="Next update" text={left => `in ${Math.ceil(left / 60_000)} min`} until={start + 1_800_000} />
    </div>
  )
};
