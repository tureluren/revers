import { NoticeList } from "../index.js";

export default { title: "Feedback/NoticeList", component: NoticeList, parameters: { span: 6 } };

export const Attention = {
  render: () => (
    <NoticeList
      items={[
        { key: "node", title: "Server 2 does not answer", detail: "since 09:17", intent: "negative", href: "#server-2" },
        { key: "jobs", title: "3 jobs failed", detail: "in the last 24 hours", href: "#jobs" },
        { key: "season", title: "The new season starts on Friday", intent: "info" }
      ]}
      label="Needs attention"
    />
  )
};
export const AllWell = { render: () => <NoticeList empty="Everything runs." items={[]} label="Needs attention" /> };
