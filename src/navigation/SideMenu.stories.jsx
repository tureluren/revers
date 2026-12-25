import { SideMenu } from "../index.js";

export default { title: "Navigation/SideMenu", component: SideMenu, parameters: { span: 4, flush: true, tone: "lists" } };

export const Main = {
  render: () => (
    <SideMenu
      areas={[{ label: "Football", href: "#/sidemenu?a", icon: "shield", active: true }, { label: "Tennis", href: "#/sidemenu?b", icon: "circle-dot" }, { label: "Darts", href: "#/sidemenu?c", icon: "target" }]}
      groups={[
        { links: [{ label: "Market", href: "#/sidemenu?1", icon: "chart-line", count: 3 }, { label: "Match", href: "#/sidemenu?2", icon: "trophy", active: true }] },
        { label: "Data", links: [{ label: "Table", href: "#/sidemenu?3", icon: "layers", attention: "New results" }, { label: "Player", href: "#/sidemenu?4", icon: "user" }, { label: "Log out", icon: "log-out", onSelect: () => undefined }] }
      ]}
      label="Example menu"
    />
  )
};
