import { FormGuide } from "../index.js";

export default { title: "Figures/FormGuide", component: FormGuide, parameters: { span: 4 } };

export const LastFive = { render: () => <FormGuide results={["win", "win", "win", "draw", "loss"]} /> };
