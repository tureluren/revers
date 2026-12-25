import { LogView } from "../index.js";

export default { title: "Feedback/LogView", component: LogView, parameters: { span: 12 } };

export const Output = {
  render: () => <LogView label="Output" text={"$ revers build\n80 components\nrevers.css  51 kB\nindex.d.ts  up to date\n\nDone."} />
};
