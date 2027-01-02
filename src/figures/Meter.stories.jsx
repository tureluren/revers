import { Meter, MeterList } from "../index.js";

export default { title: "Figures/Meter", component: Meter, parameters: { span: 6 } };

export const Machine = {
  render: () => (
    <MeterList label="Measurements of the machine">
      <Meter dangerFrom={85} label="Processor" max={100} min={20} text="54 °C" value={54} warningFrom={70} />
      <Meter dangerFrom={70} label="Disk" max={90} min={20} text="63 °C" value={63} warningFrom={60} />
      <Meter label="Power" max={60} note="at the socket" text="21 W" value={21} />
      <Meter label="Internet" max={100} value={null} />
    </MeterList>
  )
};
