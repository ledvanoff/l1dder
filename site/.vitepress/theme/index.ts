import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import L1Home from "./components/L1Home.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("L1Home", L1Home);
  },
} satisfies Theme;
