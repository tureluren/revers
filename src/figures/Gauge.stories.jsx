import { Gauge, InstrumentPanel } from "../index.js";

export default { title: "Figures/Gauge", component: Gauge, parameters: { span: 6 } };

export const Dashboard = {
  render: () => (
    <InstrumentPanel label="Measurements of the boat">
      <Gauge dangerFrom={85} label="Engine" max={95} min={20} text="54 °C" value={54} warningFrom={70} />
      <Gauge dangerFrom={70} label="Battery" max={80} min={20} text="63 °C" value={63} warningFrom={60} />
      <Gauge label="Power" max={60} note="at the socket" text="21 W" value={21} />
      <Gauge label="Wind" max={100} value={null} />
    </InstrumentPanel>
  )
};
