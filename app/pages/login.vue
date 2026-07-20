<template>
  <div class="min-h-screen bg-zinc-950 text-white flex overflow-hidden">
    <div
      class="hidden lg:flex w-1/2 relative overflow-hidden bg-linear-to-br from-zinc-950 via-black to-emerald-950">

      <!-- Background Glow -->
      <div
        class="absolute -top-40 -left-40 w-lg h-128 rounded-full bg-emerald-500/10 blur-[160px] animate-pulse">
      </div>

      <div
        class="absolute bottom-0 right-0 w-[24rem] h-96 rounded-full bg-cyan-500/10 blur-[140px]">
      </div>

      <div
        class="absolute inset-0 opacity-20"
        style="background-image: radial-gradient(#27272a 1px, transparent 1px); background-size: 30px 30px;">
      </div>

      <div class="relative z-10 flex flex-col justify-center px-20 max-w-2xl">

        <div
          class="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400 mb-8">

          <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>

          AI Powered RAG Platform

        </div>

        <h1 class="text-6xl font-black leading-tight tracking-tight">

          RAG<span class="text-emerald-400"> Studio</span>

        </h1>

        <p class="mt-6 text-zinc-400 text-lg leading-8 max-w-xl">

          Upload documents, build your personal knowledge base, and chat
          intelligently using Gemini, Mastra, Prisma, and pgvector.

        </p>

        <div class="mt-14 space-y-6">

          <div
            v-for="(feature, index) in features"
            :key="index"
            class="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-md p-5 transition hover:border-emerald-500/40">

            <div
              class="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20">

              <svg
                class="w-5 h-5 text-emerald-400"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                viewBox="0 0 24 24">

                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M5 13l4 4L19 7" />

              </svg>

            </div>

            <span class="text-zinc-300 text-lg">

              {{ feature }}

            </span>

          </div>

        </div>

        <div class="mt-16 border-t border-zinc-800 pt-8">

          <p class="text-sm text-zinc-500">

            Built for developers building AI-powered document assistants.

          </p>

        </div>

      </div>

    </div>

    <div class="flex flex-1 items-center justify-center p-8 lg:p-16">

      <div
        class="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900/70 backdrop-blur-xl shadow-2xl p-8">

        <div class="mb-8">

         

          <h2 class="mt-5 text-4xl font-bold">

            {{ isLogin ? "Welcome Back " : "Create Your Account" }}

          </h2>

          <p class="mt-3 text-zinc-400 leading-7">

            {{
              isLogin
                ? "Sign in to continue chatting with your AI knowledge base."
                : "Create an account and start building your own intelligent document assistant."
            }}

          </p>

        </div>

        <form
          class="space-y-5"
          @submit.prevent="handleSubmit">

          <div v-if="!isLogin">

            <label class="mb-2 block text-sm text-zinc-400">

              Full Name

            </label>

            <input
              v-model.trim="formFields.fullName"
              type="text"
              placeholder="John Doe"
              class="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 outline-none transition focus:border-emerald-500" />

          </div>

          <div>

            <label class="mb-2 block text-sm text-zinc-400">

              Email Address

            </label>

            <input
              v-model.trim="formFields.email"
              type="email"
              placeholder="you@example.com"
              class="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 outline-none transition focus:border-emerald-500" />

          </div>

          <div>

            <label class="mb-2 block text-sm text-zinc-400">

              Password

            </label>

            <input
              v-model.trim="formFields.password"
              type="password"
              placeholder="••••••••"
              class="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 outline-none transition focus:border-emerald-500" />

          </div>

          <div
            v-if="successMessage"
            class="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">

            {{ successMessage }}

          </div>

          <div
            v-if="errorMessage"
            class="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">

            {{ errorMessage }}

          </div>

          <button
            :disabled="loading"
            class="w-full rounded-xl bg-emerald-500 py-3.5 text-lg font-semibold transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60">

            {{
              loading
                ? "Please wait..."
                : isLogin
                  ? "Sign In"
                  : "Create Account"
            }}

          </button>

        </form>

        <div class="relative my-8">

          <div class="border-t border-zinc-800"></div>

        </div>

        <p class="text-center text-zinc-400">

          <span v-if="isLogin">

            New to RAG Studio?

            <button
              class="ml-1 font-semibold text-emerald-400 hover:text-emerald-300"
              @click="toggle">

              Create Account

            </button>

          </span>

          <span v-else>

            Already have an account?

            <button
              class="ml-1 font-semibold text-emerald-400 hover:text-emerald-300"
              @click="toggle">

              Sign In

            </button>

          </span>

        </p>

      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue"
const { $csrfFetch } = useNuxtApp()
const isLogin = ref(true)
const loading = ref(false)
const errorMessage = ref("")
const successMessage = ref("")
const {fetch}=useUserSession()
const features = [
  "Upload PDF, DOCX & TXT Documents",
  "Persistent Knowledge Base",
  "Semantic Search with pgvector",
  "Powered by Gemini & Mastra"
]

const formFields = reactive({
  fullName: "",
  email: "",
  password: ""
})

function toggle() {
  isLogin.value = !isLogin.value
  errorMessage.value = ""
}

async function handleSubmit() {
  try {
    loading.value = true
    errorMessage.value = ""
    successMessage.value = ""
    const baseBody = {
      email: formFields.email,
      password: formFields.password
    }
    const { body, route } = isLogin.value
      ? { body: baseBody, route: "login" }
      : { body: { ...baseBody, name: formFields.fullName }, route: "signup" }
    const response: any = await $csrfFetch(`/api/${route}`, {
      method: "POST",
      body
    })

    successMessage.value = response.message || "Success!"
    await fetch()
    await navigateTo('/')

  } catch (error: any) {
     if (error.data?.message && error.data?.statusCode == 400) {
            const [err] = JSON.parse(error.data?.message)
            errorMessage.value =
                err?.message || "Check the input fields"
            return
        }
    errorMessage.value =
      error?.data?.statusMessage ||
      error?.data?.message ||
      "Something went wrong"

  } finally {
    loading.value = false
  }

}


</script>