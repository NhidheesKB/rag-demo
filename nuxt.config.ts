import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  css: ["~/assets/css/main.css"],

  devtools: { enabled: true, vscode: { enabled: true } },
  modules: ["nuxt-auth-utils", "nuxt-csurf"],
  vite: {
    plugins: [tailwindcss()],
  },
});