import { DonutChart, Grid } from "../index.js";

export default { title: "Charts/DonutChart", component: DonutChart, parameters: { span: 6 } };

export const Goals = {
  render: () => <DonutChart label="Goals" note="goals" parts={[{ label: "Open play", value: 41, text: "41" }, { label: "Set piece", value: 14, text: "14" }, { label: "Penalty", value: 6, text: "6" }]} text="61" />
};
export const Ready = {
  render: () => (
    <Grid gap={4} minWidth={150}>
      <DonutChart label="Reports" legend={false} note="ready" parts={[{ label: "ready", value: 84, color: "var(--rv-gain)" }, { label: "waiting", value: 16, color: "var(--rv-info)" }]} text="84 %" />
      <DonutChart label="Photos" legend={false} note="ready" parts={[]} text="–" />
    </Grid>
  )
};
