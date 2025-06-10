import { defineNuxtPlugin } from "#app";
import ThemeToggle from "@/components/ui/ThemeToggle.vue";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component("ThemeToggle", ThemeToggle);
});
