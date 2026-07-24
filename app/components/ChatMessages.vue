<template>
  <div
    ref="container"
    class="h-full overflow-y-auto"
  >
    <div
      v-if="messages.length === 0"
      class="flex h-full flex-col items-center justify-center px-8"
    >
      <div
        class="flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-500/20 bg-emerald-500/10"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-10 w-10 text-emerald-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12h6m-6 4h6M7 4h8l4 4v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z"
          />
        </svg>
      </div>

      <h2 class="mt-8 text-3xl font-bold">
        Start chatting with your documents
      </h2>

      <p class="mt-3 max-w-lg text-center leading-7 text-zinc-400">
        Upload PDFs, DOCX or TXT files and ask questions.
      </p>
    </div>
    <div
      v-else
      class="mx-auto max-w-5xl px-8 py-8"
    >
      <div
        v-for="message in messages"
        :key="message.id"
        class="mb-8"
      >
        <div
          v-if="message.role === 'user'"
          class="flex justify-end"
        >
          <div
            class="max-w-2xl rounded-2xl bg-emerald-500 px-6 py-4 text-black whitespace-pre-wrap"
          >
            {{
              message.parts
                ?.filter((part: any) => part.type === "text")
                ?.map((part: any) => part.text)
                ?.join("")
            }}
          </div>
        </div>
        <div
          v-else
          class="flex gap-4"
        >
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 font-bold text-black"
          >
            AI
          </div>

          <div class="flex-1">
            <div
              class="rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-5"
            >
              <p class="whitespace-pre-wrap leading-8 text-zinc-200">
                {{
                  message.parts
                    ?.filter((part: any) => part.type === "text")
                    ?.map((part: any) => part.text)
                    ?.join("")
                }}
              </p>

              <div
                v-if="
                  status === 'streaming' &&
                  message.id === messages.at(-1)?.id
                "
                class="mt-2 inline-block h-5 w-2 animate-pulse rounded bg-emerald-400"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { UIMessage } from "ai"

const props = defineProps<{
  messages: UIMessage[]
  status: string
}>()

const container = ref<HTMLDivElement>()

watch(
  () => props.messages,
  async () => {
    await nextTick()

    container.value?.scrollTo({
      top: container.value.scrollHeight,
      behavior: "smooth",
    })
  },
  {
    deep: true,
  },
)
</script>