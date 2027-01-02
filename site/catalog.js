import api from "./generated/api.json";

// StoryObject :: {
//   render :: (() -> Node) | Undefined,
//   args :: Object String Any | Undefined
// }
// Meta :: {
//   title :: String,
//   component :: Object String Any -> ReactElement,
//   parameters :: { tone :: Tone | Undefined, span :: Number | Undefined, flush :: Boolean | Undefined, hidden :: Boolean | Undefined, also :: [String] | Undefined }
// }

// ComponentApi :: Any

// Example :: {
//   name :: String,
//   story :: StoryObject,
//   source :: String
// }

// Entry :: {
//   id :: String,
//   group :: String,
//   -- The components that this entry shows.
//   names :: [String],
//   about :: String,
//   meta :: Meta,
//   examples :: [Example],
//   api :: [ComponentApi]
// }

export const GROUPS = [
  { id: "Layout", about: "Colour planes touch each other. There are no loose cards." },
  { id: "Controls", about: "Everything is large enough to press and works with the keyboard." },
  { id: "Navigation", about: "The side menu stays dark in both themes, so that the content gets the colour." },
  { id: "Feedback", about: "Say what happened and what someone can do now." },
  { id: "Figures", about: "The most important number is the largest on the screen. The rest explains it." },
  { id: "Charts", about: "Every chart has one task and uses the same two colours." },
  { id: "Sport", about: "One drawing for every field, with the same marks on it." },
  { id: "Tables", about: "Press a head to sort and a name to choose." }
];

const ORDER = ["Text", "Surface", "Grid", "Box", "Collapse", "ActionBar", "Icon", "PageHeader", "Page", "Button", "SegmentedControl", "Switch", "TextField", "Select", "SearchField", "Slider", "LevelSlider", "NumberField", "SideMenu", "TabBar", "PartNav", "Breadcrumbs", "Pagination", "Alert", "NoticeList", "Dialog", "Toast", "Tooltip", "Term", "Progress", "Countdown", "Skeleton", "EmptyState", "LogView", "Scoreboard", "BigNumber", "Stat", "Gauge", "Meter", "ActivityList", "Feed", "Ship", "ChangeBadge", "FormGuide", "PlayerMarker", "RatingBadge", "Mark", "Tag", "Timeline", "LineChart", "Compare", "ResultBars", "RatingBars", "RankedBar", "RangeBar", "MarginBar", "DivergingBar", "MirrorBars", "StepChart", "BarChart", "BarList", "DonutChart", "ScatterChart", "RadarChart", "HeatGrid", "ScoreMatrix", "NetworkDiagram", "Sparkline", "MiniBars", "Lineup", "Pitch", "Court", "SetOverview", "SetScores", "Dartboard", "LegList", "DataTable", "Standings", "StatusGrid", "MatchList"];

// modules :: Object String Any
const modules = import.meta.glob("../src/**/*.stories.jsx", { eager: true });
const sources = import.meta.glob("../src/**/*.stories.jsx", { eager: true, query: "?raw", import: "default" });

// words :: String -> String
const words = name => name.replace(/([a-z]|[A-Z](?=[A-Z][a-z]))([A-Z])/g, "$1 $2").toLowerCase().replace(/^./, c => c.toUpperCase());

// ENTRIES :: [Entry]
export const ENTRIES = Object.entries(modules).map(([path, module]) => {
  // given :: Meta
  const given = module.default;
  // Without `parameters` an example takes the full width; it must not take the website down.
  // meta :: Meta
  const meta = { ...given, parameters: given.parameters ?? {} };
  const [group = "", main = ""] = meta.title.split("/");
  const names = [main, ...(meta.parameters.also ?? [])];
  const found = names.flatMap(n => api.filter(a => a.name === n));
  const source = (sources[path] ?? "").replace(/^import .*demo\/data.*\n/gm, "").replaceAll("../index.js", "revers")
    .replace(/export default \{.*\n\n?/, "").trim();
  return {
    id: main.toLowerCase(), group, names, about: (found[0]?.about ?? "").replaceAll("`", ""), meta, api: found,
    examples: Object.entries(module).filter(([k]) => k !== "default")
      // A module gives its exports from A to Z; the file has the order that was meant.
      .sort(([a], [b]) => source.indexOf(`const ${a} =`) - source.indexOf(`const ${b} =`)).map(([name, story]) => ({ name: words(name), story, source }))
  };
}).sort((a, b) => ORDER.indexOf(a.names[0] ?? "") - ORDER.indexOf(b.names[0] ?? ""));

export const COUNT = api.length;
