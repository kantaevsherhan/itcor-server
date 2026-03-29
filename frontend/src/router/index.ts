import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";

import Home from "../views/Home.vue";
import Contacts from "../views/Contacts.vue";
import { ROUTES } from "../constants/routes";

const routes: RouteRecordRaw[] = [
  { name: ROUTES.HOME.name, path: ROUTES.HOME.link, component: Home },
  {
    name: ROUTES.CONTACTS.name,
    path: ROUTES.CONTACTS.link,
    component: Contacts,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
