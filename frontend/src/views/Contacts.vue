<script setup lang="ts">
import { useForm, useField } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { z } from "zod";

import contactsAPI from "../api/contactsAPI";
import type { IContactFeedback } from "../types/contacts";
import { HttpStatus } from "../constants/http-status";

const schema = toTypedSchema(
  z.object({
    firstName: z.string().min(1, "Минимум 2 символа"),
    phoneNumber: z.string().min(1, "Минимум 2 символа"),
    email: z.string().email("Неверный email"),
    message: z.string().min(1, "Минимум 6 символов"),
  }),
);

const { handleSubmit } = useForm({ validationSchema: schema });

const { value: firstName } = useField<string>("firstName");
const { value: phoneNumber } = useField<string>("phoneNumber");
const { value: email } = useField<string>("email");
const { value: message } = useField<string>("message");

const onSubmit = handleSubmit(async (values) => {
  const response = await contactsAPI.createFeedback(values as IContactFeedback);

  if (response.status === HttpStatus.Created) {
    alert("Ваша заявка принята!");
  }
});
</script>

<template>
  <div class="contacts p:48px bg:#fff r:12px bg:#fff">
    <div class="inner flex jc:space-between">
      <div class="left pr:75px w:50%">
        <h2 class="f:32px f:semibold font-montserrat mb:33px">
          Готовы обсудить ваш проект?
        </h2>

        <p>
          Заполните форму ниже или свяжитесь с нами удобным для вас способом, и
          наш менеджер свяжется с вами в ближайшее время!
        </p>
      </div>

      <form
        class="right w:50%"
        @submit="onSubmit"
      >
        <div class="grid grid-cols:2 gap:12px">
          <input
            v-model="firstName"
            type="text"
            placeholder="Ваше имя"
            class="p:10px|12px border:none f:16px font-roboto r:4px bg:#F6F6F6 outline:#eee grid-col-span:2"
            required
          />

          <input
            v-model="phoneNumber"
            type="tel"
            placeholder="Номер телефона"
            class="p:10px|12px border:none f:16px font-roboto r:4px bg:#F6F6F6 outline:#eee"
            required
          />

          <input
            v-model="email"
            type="email"
            placeholder="e-mail"
            class="p:10px|12px border:none f:16px font-roboto r:4px bg:#F6F6F6 outline:#eee"
            required
          />

          <textarea
            v-model="message"
            placeholder="Сообщение"
            class="p:10px|12px border:none f:16px font-roboto r:4px bg:#F6F6F6 outline:#eee h:120px grid-col-span:2"
            required
          ></textarea>
        </div>

        <div class="flex jc:end ai:center mt:24px">
          <button
            type="submit"
            class="p:10px|24px border:none f:#fff bg:#d9940f bg:#a5710b:hover r:4px cursor:pointer font-roboto f:16px"
          >
            Отправить
          </button>
        </div>

        <p class="text:end f:12px opacity:0.5 mt:6px">
          Нажимая на кнопку я соглашаюсь на обработку персональных данных
        </p>
      </form>
    </div>
  </div>
</template>
