const config = {
  stories: ["../src/**/*.stories.jsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  staticDirs: ["../site/public"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true },
  // Relative, so that it also works below /revers/storybook/ on GitHub Pages.
  viteFinal: vite => ({ ...vite, base: "./" })
};

export default config;
