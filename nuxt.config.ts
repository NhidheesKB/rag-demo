import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  css: ["~/assets/css/main.css"],
  hub: {
    blob: {
      driver: 'vercel-blob',
      token: process.env.BLOB_READ_WRITE_TOKEN,
      access:'private'
    }
  },
  csurf: {
    https: !!process.env.NODE_ENV || false,
    cookie: {
      path: '/',
      httpOnly: true,
      sameSite: 'strict'
    },
  },
  devtools: { enabled: true, vscode: { enabled: true } },
  modules: ["nuxt-auth-utils", "nuxt-csurf", "@nuxthub/core"],
  vite: {
    plugins: [tailwindcss()],
  },
  routeRules: {
    "/api/upload/**": {
      csurf: false
    },
    "/api/chat":{
      csurf:false
    }
  }
});