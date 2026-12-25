import { AppShell, Page, PageHeader, SideMenu } from "../index.js";

export default { title: "Layout/AppShell", component: AppShell, parameters: { hidden: true, flush: true, layout: "fullscreen", also: ["Page"] } };

export const App = {
  render: () => (
    <AppShell
      attention
      brand="Revers"
      menu={<SideMenu brand="Revers" groups={[{ links: [{ label: "Market", href: "#market", icon: "chart-line" }, { label: "Match", href: "#match", icon: "trophy", active: true }] }]} label="Main menu" />}
    >
      <Page>
        <PageHeader description="On a small screen the menu opens over the page." title="Match" />
        <p>The content has space around it.</p>
      </Page>
    </AppShell>
  )
};
