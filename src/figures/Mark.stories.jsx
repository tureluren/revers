import { Mark } from "../index.js";

export default { title: "Figures/Mark", component: Mark, parameters: { span: 4 } };

// SOURCES :: [{ name :: String, icon :: IconName, color :: Number }]
const SOURCES = [{ name: "Odds", icon: "coins", color: 7 }, { name: "Players", icon: "users", color: 4 }, { name: "Results", icon: "flag", color: 8 }, { name: "Weather", icon: "cloud", color: 2 }];

export const FourSources = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      {SOURCES.map(({ name, icon, color }) => <span key={name} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Mark color={color} icon={icon} />{name}</span>)}
    </div>
  )
};
