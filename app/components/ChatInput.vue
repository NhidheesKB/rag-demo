<template>
  <div class="border-t border-zinc-800 bg-zinc-950">
    <div class="mx-auto max-w-5xl p-6">
      <div
        class="rounded-3xl border border-zinc-800 bg-zinc-900 transition focus-within:border-emerald-500"
      >
        <textarea
          ref="textarea"
          v-model="message"
          rows="1"
          :disabled="loading"
          placeholder="Ask anything about your uploaded documents..."
          class="w-full resize-none bg-transparent px-6 pt-5 text-zinc-100 placeholder:text-zinc-500 outline-none"
          @input="resizeTextarea"
          @keydown.enter.exact.prevent="submit"
          @keydown.enter.shift.exact.stop
        />

        <div class="flex items-center justify-between px-4 py-4">
          <div class="hidden items-center gap-2 md:flex">
            <div
              class="flex items-center gap-2 rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400"
            >
              <span class="h-2 w-2 rounded-full bg-emerald-400" />
              RAG Enabled
            </div>
          </div>

          <button
            :disabled="loading || !message.trim()"
            @click="submit"
            class="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              v-if="loading"
              class="h-5 w-5 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
                class="opacity-25"
              />

              <path
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                class="opacity-75"
              />
            </svg>

            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12l14-7-4 7 4 7-14-7z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  loading: boolean
}>()

const emit = defineEmits<{
  (e: "send", message: { text: string }): void
}>()

const message = ref("")

const textarea = ref<HTMLTextAreaElement>()

function resizeTextarea() {
  if (!textarea.value) return

  textarea.value.style.height = "auto"
  textarea.value.style.height = textarea.value.scrollHeight + "px"
}

async function submit() {
  if (!message.value.trim() || props.loading) return

  emit("send", {
    text: message.value,
  })

  message.value = ""

  await nextTick()

  resizeTextarea()
}
</script>