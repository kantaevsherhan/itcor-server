<script setup lang="ts">
import { Phone } from "@lucide/vue";
</script>

<template>
  <footer class="footer">
    <div class="contacts f:#fff flex jc:space-between mb:48px mt:48px">
      <div class="left w:50%">
        <p
          class="font-montserrat font:semibold opacity:0.2 f:#fff f:20px mb:24px"
        >
          Наш адрес
        </p>
        <p>Акмолтинская область, г. Кокшетау, ул. Иванов 12</p>
      </div>

      <div class="right w:50%">
        <p
          class="font-montserrat font:semibold opacity:0.2 f:#fff f:20px mb:24px"
        >
          Наши контакты
        </p>
        <p class="flex gap-x:12px ai:center mb:10px">
          <Phone :size="18" />
          <span>+7 (778) 777 7777</span>
        </p>
        <p class="flex gap-x:12px ai:center">
          <Phone :size="18" />
          <span>+7 (778) 888 8888</span>
        </p>
      </div>
    </div>

    <p
      class="font-montserrat uppercase font:semibold opacity:0.2 f:#fff text:center"
    >
      ТОО “ITCOR”
    </p>
  </footer>
</template>
