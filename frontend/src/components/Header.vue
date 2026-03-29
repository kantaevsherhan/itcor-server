<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";

import { ROUTES } from "../constants/routes";

const router = useRouter();
const route = useRoute();

const links = [
  {
    label: "Главная",
    viewName: ROUTES.HOME.name,
  },
  {
    label: "О нас",
    viewName: "",
  },
  {
    label: "Услуги",
    viewName: "",
  },
  {
    label: "Контакты",
    viewName: ROUTES.CONTACTS.name,
  },
];
</script>

<template>
  <header class="header flex jc:space-between ai:center mb:120px">
    <img
      src="/logo.png"
      alt="logo"
      class="w:145px h:31px cursor:pointer"
      @click="router.push({ name: ROUTES.HOME.name })"
    />

    <nav class="flex gap-x:48px">
      <span
        v-for="link in links"
        :key="link.label"
        :class="[
          { 'header-link-button-active': route.name === link.viewName },
          'rel f:#fff f:#c5c5c5:hover cursor:pointer p:10px',
        ]"
        @click="router.push({ name: link.viewName })"
      >
        {{ link.label }}
      </span>
    </nav>
  </header>
</template>
