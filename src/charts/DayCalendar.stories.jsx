import { DayCalendar } from "../index.js";

export default { title: "Charts/DayCalendar", component: DayCalendar, parameters: { span: 12 } };

const START = Date.UTC(2025, 2, 3);
const DAYS = Array.from({ length: 660 }, (_, i) => {
  const share = i % 23 === 0 ? null : Math.min(1, Math.max(0, (i - 80) / 420 + Math.sin(i / 9) / 5));
  return { day: new Date(START + i * 86_400_000).toISOString().slice(0, 10), share, text: share === null ? "nothing planned" : `${Math.round(share * 100)}% complete` };
});

export const TwoYears = { render: () => <DayCalendar days={DAYS} from="2025-03-03" label="Complete per day" onSelect={() => undefined} scale={["nothing", "all"]} to="2026-12-22" /> };
