import { Gauge, Grid, InstrumentPanel } from "../index.js";

export default { title: "Figures/Gauge", component: Gauge, parameters: { span: 6 } };

export const Machine = {
  render: () => (
    <Grid gap={4} minWidth={150}>
      <Gauge dangerFrom={85} label="Processor" max={100} min={20} text="54 °C" value={54} warningFrom={70} />
      <Gauge dangerFrom={70} label="Disk" max={90} min={20} text="63 °C" value={63} warningFrom={60} />
      <Gauge label="Power" max={60} note="At the socket" text="21 W" value={21} />
      <Gauge label="Internet" max={100} value={null} />
    </Grid>
  )
};

export const Dashboard = {
  render: () => (
    <InstrumentPanel label="Measurements of the machine">
      <Gauge dangerFrom={85} label="Processor" max={100} min={20} round text="54 °C" value={54} warningFrom={70} />
      <Gauge dangerFrom={70} label="Disk" max={90} min={20} round text="63 °C" value={63} warningFrom={60} />
      <Gauge label="Power" max={60} note="At the socket" round text="21 W" value={21} />
      <Gauge label="Internet" max={100} round value={null} />
    </InstrumentPanel>
  )
};
