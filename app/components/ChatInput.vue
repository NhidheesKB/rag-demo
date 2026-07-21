<template>
  <div class="border-t border-zinc-800 bg-zinc-950">

    <div class="max-w-5xl mx-auto p-6">

      <div
        class="rounded-3xl border border-zinc-800 bg-zinc-900 transition focus-within:border-emerald-500">

        <textarea
          ref="textarea"
          v-model="message"
          rows="1"
          :disabled="loading"
          placeholder="Ask anything about your uploaded documents..."
          class="w-full resize-none bg-transparent px-6 pt-5 text-zinc-100 placeholder:text-zinc-500 outline-none"
          @input="resizeTextarea"
          @keydown.enter.exact.prevent="sendMessage"
          @keydown.enter.shift.exact.stop
        />

        <div
          class="flex items-center justify-between px-4 py-4">


          <div class="flex items-center gap-2">

            <div
              class="hidden md:flex items-center gap-2 rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">

              <span class="h-2 w-2 rounded-full bg-emerald-400"></span>

              RAG Enabled

            </div>

          </div>

          <button
            :disabled="loading || !message.trim()"
            @click="sendMessage"
            class="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-40">


            <svg
              v-if="loading"
              class="h-5 w-5 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24">

              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4" />

              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>

            </svg>


            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">

              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12l14-7-4 7 4 7-14-7z"/>

            </svg>

          </button>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup lang="ts">

const message = ref("")
const loading = ref(false)

const textarea = ref<HTMLTextAreaElement>()

function resizeTextarea() {

  if (!textarea.value) return

  textarea.value.style.height = "auto"

  textarea.value.style.height =
    textarea.value.scrollHeight + "px"

}

async function sendMessage() {

  if (!message.value.trim()) return

  console.log(message.value)

  loading.value = true

  // await new Promise(resolve => setTimeout(resolve, 1000))

  message.value = ""

  loading.value = false

  // nextTick(() => resizeTextarea())

}

</script>