import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  css: ["~/assets/css/main.css"],

  modules: ["nuxt-auth-utils", "nuxt-csurf", "@nuxthub/core"],

  vite: {
    plugins: [tailwindcss()],

    ssr: {
      noExternal: [
        "mastra",
        "@mastra/core",
        "@mastra/ai-sdk",
        "@mastra/rag",
        "@mastra/memory",
        "@mastra/pg",
        "@mastra/schema-compat",
        "zod-from-json-schema-v3",
        "zod-from-json-schema",
        "@napi-rs/canvas",
        "pdf-parse",
        "pdfjs-dist",
        "ai",
        "zod",
        "zod/v4",

        "@ai-sdk/provider",
        "@ai-sdk/provider-utils",
        "@ai-sdk/provider-utils-v5",
        "@ai-sdk/google",
        "@ai-sdk/groq",
      ],
    },
  },

  nitro: {
    externals: {
      inline: [
        "mastra",
        "@mastra/core",
        "@mastra/ai-sdk",
        "@mastra/rag",
        "@mastra/memory",
        "@mastra/pg",
        "@mastra/schema-compat",
        "@napi-rs/canvas",
        "pdf-parse",
        "pdfjs-dist",
        "ai",
        "zod",
        "zod/v4",
        "zod-from-json-schema-v3",
        "zod-from-json-schema",
        "@ai-sdk/provider",
        "@ai-sdk/provider-utils",
        "@ai-sdk/provider-utils-v5",
        "@ai-sdk/google",
        "@ai-sdk/groq",
      ],
    },
  },

  hub: {
    blob: {
      driver: "vercel-blob",
      token: process.env.BLOB_READ_WRITE_TOKEN,
      access: "private",
    },
  },

  csurf: {
    https: !!process.env.NODE_ENV,
    cookie: {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
    },
  },

  routeRules: {
    "/api/upload/**": {
      csurf: false,
    },
    "/api/chat": {
      csurf: false,
    },
  },

  devtools: {
    enabled: true,
    vscode: {
      enabled: true,
    },
  },
});
