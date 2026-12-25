import { Breadcrumbs } from "../index.js";

export default { title: "Navigation/Breadcrumbs", component: Breadcrumbs, parameters: { span: 6 } };

export const Player = {
  render: () => <Breadcrumbs crumbs={[{ label: "Football", href: "#/breadcrumbs" }, { label: "First division", href: "#/breadcrumbs?1" }, { label: "Verhoeven" }]} label="Where you are" />
};
