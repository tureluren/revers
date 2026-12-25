import { RangeBar } from "../index.js";

export default { title: "Charts/RangeBar", component: RangeBar, parameters: { span: 4, tone: "range" } };

export const Periods = {
  render: () => <div><RangeBar high={4209.7} label="Day" low={4137.5} value={4182.7} /><RangeBar high={4266.8} label="Month" low={3992.1} value={4182.7} /><RangeBar high={4266.8} label="Year" low={3646.1} value={4182.7} /></div>
};
