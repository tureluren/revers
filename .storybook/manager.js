import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({ theme: create({ base: "light", brandTitle: "Revers", brandImage: "./logo-light.svg", brandUrl: "./" }) });
