<template>
  <div class="flex h-screen bg-zinc-950 text-white overflow-hidden">

    <!-- Sidebar -->
    <Sidebar class="hidden md:flex" />

    <!-- Main -->
    <main class="flex flex-1 flex-col">

      <ChatHeader />

      <div class="flex-1 overflow-hidden">
        <ChatMessages />
      </div>

      <ChatInput />

    </main>

  </div>
</template>

<script setup lang="ts">
import ChatInput from '~/components/ChatInput.vue';
import ChatMessages from '~/components/ChatMessages.vue';

definePageMeta({
  middleware: "authenticated",
})
</script>