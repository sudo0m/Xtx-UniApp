import { createSSRApp } from "vue";
import App from "./App.vue";
import pinia from "./stores";
import "./styles/fonts.scss";

export function createApp() {
  const app = createSSRApp(App);

  // 注册 Pinia
  app.use(pinia);

  return {
    app,
  };
}
