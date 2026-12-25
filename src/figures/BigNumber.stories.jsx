import { BigNumber } from "../index.js";

export default { title: "Figures/BigNumber", component: BigNumber, parameters: { span: 6, tone: "market" } };

export const Index = { render: () => <BigNumber label="Noordzee 30" note="+1.23% today" value="4,182.7" /> };
