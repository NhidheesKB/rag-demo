<template>
  <aside
    class="w-80 h-screen border-r border-zinc-800 bg-zinc-950 flex flex-col">
    <div class="p-6 border-b border-zinc-800">

      <div class="flex items-center gap-3">

        <div
          class="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-6 h-6 text-emerald-400"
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

        <div>

          <h2 class="font-bold text-xl">
            RAG Studio
          </h2>

          <p class="text-xs text-zinc-500">
            AI Knowledge Base
          </p>

        </div>

      </div>

    </div>
    <div class="p-5">

      <button
        class="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 transition py-3 font-semibold flex items-center justify-center gap-2">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">

          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"/>

        </svg>

        Upload Document

      </button>

    </div>
    <div class="flex-1 overflow-y-auto px-5">

      <h3
        class="uppercase text-xs tracking-wider text-zinc-500 mb-4">

        Uploaded Documents

      </h3>

      <div
        v-for="file in files"
        :key="file.id"
        class="mb-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 hover:border-emerald-500/30 transition cursor-pointer">

        <div class="flex justify-between items-start">

          <div class="flex gap-3">

            <div
              class="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">

              📄

            </div>

            <div>

              <p
                class="font-medium text-sm line-clamp-1">

                {{ file.name }}

              </p>

              <p
                class="text-xs text-zinc-500 mt-1">

                {{ file.size }}

              </p>

            </div>

          </div>

          <button
            class="text-zinc-500 hover:text-red-400 transition">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">

              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"/>

            </svg>

          </button>

        </div>

      </div>

    </div>

       <div
      class="border-t border-zinc-800 p-5">

      <div
        class="flex items-center justify-between">

        <div
          class="flex items-center gap-3">

          <div
            class="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold">

            N

          </div>

          <div>

            <p
              class="font-medium">

              {{ useUserSession().user.value?.name??""  }}

            </p>

          </div>

        </div>

        <button
          class="text-zinc-500 hover:text-red-400">

          Logout

        </button>

      </div>

    </div>

  </aside>
</template>

<script setup lang="ts">



</script>