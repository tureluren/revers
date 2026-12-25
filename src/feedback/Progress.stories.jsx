import { Progress, Spinner } from "../index.js";

export default { title: "Feedback/Progress", component: Progress, parameters: { span: 4, tone: "market", also: ["Spinner"] } };

export const Loading = {
  render: () => <div style={{ display: "grid", gap: 20 }}><Progress label="Loading the season" value={0.67} /><Progress label="Nobody knows how long" /><Spinner /></div>
};
