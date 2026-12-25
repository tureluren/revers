import { BarChart, formatNumber } from "../index.js";

export default { title: "Charts/BarChart", component: BarChart, parameters: { span: 8, tone: "market", also: ["Legend"] } };

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const Grouped = {
  render: () => <BarChart categories={DAYS} label="Matches per day" series={[{ id: "all", label: "Matches", values: [12, 31, 44, 28, 63, 184, 151] }, { id: "odds", label: "With odds", values: [9, 27, 41, 20, 60, 171, 140] }]} />
};

export const GainAndLoss = {
  render: () => <BarChart categories={DAYS} formatY={y => formatNumber(y, "en") + "%"} label="Return per day" onSelect={() => undefined} series={[{ id: "roi", label: "Return", values: [2.1, -1.4, 0.8, null, 3.2, -2.6, 1.1] }]} signed />
};
