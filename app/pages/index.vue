<template>
  <div class="flex h-screen overflow-hidden bg-zinc-950 text-white">
    <Sidebar class="hidden md:flex" />

    <main class="flex flex-1 flex-col">
      <ChatHeader />

      <div class="flex-1 overflow-hidden">
        <ChatMessages
          :messages="chatMessages"
          :status="status"
        />

      </div>
      <ChatInput
        :loading="status === 'submitted' || status === 'streaming'"
        @send="sendMessage"
      />
    </main>

  </div>
</template>

<script setup lang="ts">
import { useChat } from "@ai-sdk/vue"
definePageMeta({
  middleware: "authenticated",
})

const {
  messages,
  status,
  sendMessage,
  stop,
  error,
} = useChat({
 
})
const chatMessages = computed(() =>
  messages.value.map(m => ({
    ...m,
    parts: [...m.parts],
  })),
)
</script>