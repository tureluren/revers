import { RatingBars } from "../index.js";

export default { title: "Charts/RatingBars", component: RatingBars, parameters: { span: 6, tone: "darts" } };

const ratings = [8.2, 6.9, 6.5, 8.2, 7.9, 7.7, 6.9, 6.9, 8.4, 6.7, 6.7, 8.2, 7.3, 7.9, 7, 8, 7.4];
export const Season = {
  render: () => <RatingBars highlightFrom={7.5} items={ratings.map((value, i) => ({ label: String(i + 1), value }))} label="Rating per matchday" min={4} note="Rating per matchday, yellow from 7.5" />
};
