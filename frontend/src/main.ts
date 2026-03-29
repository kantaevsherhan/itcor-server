import { createApp } from "vue";

import "@master/css";

import "./assets/scss/index.scss";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);

app.use(router);

app.mount("#app");
