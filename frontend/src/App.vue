<script setup lang="ts">
import Footer from "./components/Footer.vue";
import Header from "./components/Header.vue";
</script>

<template>
  <div class="container bg:#2C303D">
    <div class="inner-container py:24px">
      <Header />

      <main class="content">
        <RouterView />
      </main>

      <Footer />
    </div>
  </div>
</template>
