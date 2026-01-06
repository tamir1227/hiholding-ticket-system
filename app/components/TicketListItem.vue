<template>
  <div class="border-b last:border-0 p-3">
    <div class="font-semibold">{{ ticket.title }}</div>
    <div class="flex justify-between">
      <p class="text-gray-600 text-sm">{{ ticket.status }}</p>
      <p class="text-gray-600 text-sm">{{ ticket.date }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  ticket: {
    type: Object,
    required: true,
  },
});
</script>

<style lang="scss" scoped></style>
