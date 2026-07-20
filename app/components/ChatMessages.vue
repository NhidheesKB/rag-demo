<template>
  <div
    ref="container"
    class="h-full overflow-y-auto">

    <div
      v-if="messages.length === 0"
      class="h-full flex flex-col items-center justify-center px-8">

      <div
        class="w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-10 h-10 text-emerald-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">

          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12h6m-6 4h6M7 4h8l4 4v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z"/>

        </svg>

      </div>

      <h2
        class="mt-8 text-3xl font-bold">

        Start chatting with your documents

      </h2>

      <p
        class="mt-3 max-w-lg text-center text-zinc-400 leading-7">

        Upload PDFs, DOCX or TXT files from the sidebar and ask questions.
        Your documents are embedded, stored in pgvector and searched using
        semantic similarity.

      </p>

      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 max-w-3xl">

        <button
          v-for="question in suggestions"
          :key="question"
          class="rounded-xl border border-zinc-800 bg-zinc-900 p-5 text-left hover:border-emerald-500 transition">

          {{ question }}

        </button>

      </div>

    </div>

    <div
      v-else
      class="max-w-5xl mx-auto px-8 py-8">

      <div
        v-for="message in messages"
        :key="message.id"
        class="mb-8">

        <div
          v-if="message.role === 'user'"
          class="flex justify-end">

          <div
            class="max-w-2xl rounded-2xl bg-emerald-500 text-black px-6 py-4">

            {{ message.content }}

          </div>

        </div>

        <div
          v-else
          class="flex gap-4">

          <div
            class="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold">

            AI

          </div>

          <div class="flex-1">

            <div
              class="rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-5">

              <p
                class="whitespace-pre-wrap leading-8 text-zinc-200">

                {{ message.content }}

              </p>

            </div>

            <div
              v-if="message.sources?.length"
              class="mt-4 flex flex-wrap gap-3">

              <div
                v-for="source in message.sources"
                :key="source.name"
                class="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3">

                <div
                  class="text-sm font-medium">

                  📄 {{ source.name }}

                </div>

                <div
                  class="text-xs text-zinc-500 mt-1">

                  Page {{ source.page }}

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup lang="ts">

const container = ref()

const suggestions = [

//   "Summarize my uploaded documents",

//   "Compare two PDFs",

//   "Explain the important concepts",

//   "Generate interview questions"

]

const messages = ref([

  // Leave empty for now

])

</script>