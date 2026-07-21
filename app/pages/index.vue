<template>
  <div class="flex h-screen bg-zinc-950 text-white overflow-hidden">
    <Sidebar class="hidden md:flex" />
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
definePageMeta({
  middleware: "authenticated",
})
</script>