import { messagesNl, ReversProvider, Surface } from "../src/index.js";
import "../src/styles/index.css";

const preview = {
  parameters: { layout: "fullscreen", controls: { expanded: true }, a11y: { test: "error" } },
  globalTypes: {
    theme: { toolbar: { title: "Theme", icon: "mirror", items: ["light", "dark"], dynamicTitle: true } },
    density: { toolbar: { title: "Density", icon: "component", items: ["comfortable", "compact"], dynamicTitle: true } },
    language: { toolbar: { title: "Language", icon: "globe", items: [{ value: "en", title: "English" }, { value: "nl-BE", title: "Nederlands" }], dynamicTitle: true } }
  },
  initialGlobals: { theme: "light", density: "comfortable", language: "en" },
  decorators: [(Story, { globals, parameters }) => (
    <ReversProvider density={globals.density} locale={globals.language} messages={globals.language === "en" ? undefined : messagesNl} theme={globals.theme}>
      <Surface flush={parameters.flush} tone={(parameters.tone) ?? "plain"}><Story /></Surface>
    </ReversProvider>
  )]
};

export default preview;
