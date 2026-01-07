<script setup lang="ts">
// Жагсаалтын бүтцийг тодорхойлох
interface LinkItem {
  id: number | string;
  title: string;
}

// Гаднаас гарчиг болон жагсаалтыг хүлээж авна
defineProps<{
  title?: string; // ? - заавал биш (default утга өгч болно)
  links: LinkItem[];
}>();
</script>

<template>
  <div>
    <h3 class="font-semibold mb-2 text-gray-900">
      {{ title || "Тусламж, заавар" }}
    </h3>

    <div class="flex flex-col space-y-2">
      <ULink
        v-for="link in links"
        :key="link.id"
        :to="`/${link.id}`"
        class="text-gray-600 hover:text-primary-500 hover:underline"
      >
        {{ link.title }}
      </ULink>
    </div>
  </div>
</template>
