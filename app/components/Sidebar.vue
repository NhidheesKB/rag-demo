<template>
  <aside
    class="flex h-screen w-80 flex-col border-r border-zinc-800 bg-zinc-950"
  >
    <div class="border-b border-zinc-800 p-6">
      <div class="flex items-center gap-4">
        <div
          class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 ring-1 ring-emerald-500/20"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6 text-emerald-400"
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

        <div>
          <h2 class="text-xl font-bold text-white">RAG Studio</h2>

          <p class="text-xs text-zinc-500">AI Knowledge Base</p>
        </div>
      </div>
    </div>

    <div class="p-5">
      <input
        ref="fileInput"
        hidden
        type="file"
        accept="text/plain,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf"
        @change="onFileSelect"
      />

      <button
        :disabled="uploading"
        @click="fileInput?.click()"
        class="group w-full rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-zinc-900 p-6 transition hover:border-emerald-500 hover:from-emerald-500/20"
      >
        <div class="flex flex-col items-center">
          <div
            class="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 transition group-hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-7 w-7 text-black"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
          </div>

          <h3 class="mt-4 text-lg font-semibold text-white">Upload Document</h3>

          <p class="mt-1 text-xs text-zinc-400">PDF • DOCX • TXT</p>
        </div>
      </button>

      <div
        v-if="uploading"
        class="mt-5 rounded-xl border border-zinc-800 bg-zinc-900 p-4"
      >
        <div class="mb-3 flex items-center justify-between">
          <span class="text-sm text-zinc-300"> Uploading... </span>
        </div>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto px-5">
      <div class="mb-4 flex items-center justify-between">
        <h3
          class="text-xs font-semibold uppercase tracking-widest text-zinc-500"
        >
          Documents
        </h3>

        <span class="rounded-full bg-zinc-800 px-2 py-1 text-xs">
          {{ data?.length || 0 }}
        </span>
      </div>

      <div
        v-if="!data?.length"
        class="rounded-2xl border border-dashed border-zinc-800 p-6 text-center"
      >
        <div
          class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900"
        >
          📄
        </div>

        <p class="text-sm text-zinc-400">No documents uploaded</p>

        <p class="mt-1 text-xs text-zinc-600">
          Upload a document to begin chatting.
        </p>
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="file in data"
          :key="file.id"
          class="group rounded-2xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-emerald-500/30"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex gap-3">
              <div
                class="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-800"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M7 4h8l4 4v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z"
                  />
                </svg>
              </div>

              <div>
                <p
                  class="max-w-[150px] truncate text-sm font-medium text-white"
                >
                  {{ file.filename }}
                </p>

                <p class="mt-1 text-xs text-zinc-500">
                  {{ formatBytes(file.size) }}
                </p>

                <NuxtLink 
                  :href="`/api/documents/${file.id}`"
                  target="_blank"
                  
                  class="mt-2 inline-flex text-xs text-emerald-400 hover:underline"
                >
                  View Document
                </NuxtLink>
              </div>
            </div>

            <button
              class="rounded-lg p-2 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <svg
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="border-t border-zinc-800 p-5">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div
            class="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 font-bold text-black"
          >
            {{ useUserSession().user.value?.name?.charAt(0).toUpperCase() }}
          </div>

          <div>
            <p class="font-medium text-white">
              {{ useUserSession().user.value?.name }}
            </p>

            <p class="text-xs text-zinc-500">Ready to chat</p>
          </div>
        </div>

        <button
          @click="logout"
          class="text-sm text-zinc-400 transition hover:text-red-400"
        >
          Logout
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
const fileInput = ref<HTMLInputElement>();
const uploading = ref(false);
const selectedFile = ref<File>();
const { clear } = useUserSession();

const upload = useUpload("/api/upload");

const { data, refresh, pending, error } = await useFetch("/api/get-files");

async function onFileSelect(event: Event) {
  const input = event.target as HTMLInputElement;
  if (!input.files?.length) return;
  selectedFile.value = input.files[0];
  uploading.value = true;
  const data = await upload(input);
  console.log("data", data);
  uploading.value = false;
  selectedFile.value = undefined;
  input.value = "";
  await refresh();
}

function formatBytes(bytes?: number) {
  if (!bytes) return "-";
  const kb = 1024;
  const mb = kb * 1024;
  const gb = mb * 1024;
  if (bytes >= gb) return (bytes / gb).toFixed(2) + " GB";
  if (bytes >= mb) return (bytes / mb).toFixed(2) + " MB";
  if (bytes >= kb) return (bytes / kb).toFixed(2) + " KB";
  return bytes + " Bytes";
}

async function logout() {
  await clear();
  await navigateTo("/login");
}
</script>
