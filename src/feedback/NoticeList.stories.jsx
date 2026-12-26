import { Button, NoticeList } from "../index.js";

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
// A button for what can be solved on the spot.
export const WithAction = {
  render: () => (
    <NoticeList
      items={[
        { key: "source", title: "The feed refuses us", detail: "next try at 18:00", intent: "negative", href: "#feed", action: <Button size="small">Try again</Button> },
        { key: "idle", title: "Server 3 has nothing to do", intent: "info", action: <Button size="small">Give it work</Button> }
      ]}
      label="Needs attention"
    />
  )
};
// Each on its own tile, for a block of its own on a dashboard.
export const Tiles = {
  render: () => (
    <NoticeList
      items={[
        { key: "source", title: "The feed refuses us", detail: "next try at 18:00", intent: "negative", href: "#feed", action: <Button size="small">Try again</Button> },
        { key: "node", title: "Server 2 is behind", detail: "two versions", href: "#server-2" },
        { key: "idle", title: "Server 3 has nothing to do", intent: "info", action: <Button size="small">Give it work</Button> }
      ]}
      label="Needs attention"
      tiles
    />
  )
};
export const AllWell = { render: () => <NoticeList empty="Everything runs." items={[]} label="Needs attention" /> };
