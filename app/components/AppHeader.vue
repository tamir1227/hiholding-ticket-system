<template>
  <header
    class="flex justify-between p-3 text-gray-500 hover:text-gray-500 dark:text-amber-300"
  >
    <strong>ZERO ONE</strong>

    <div class="flex gap-4">
      <UButton
        icon="i-lucide-shopping-bag"
        label="Сагсан дах бүтээгдэхүүнүүд"
        variant="ghost"
        color="gray"
        class="font-normal text-gray-500 hover:text-gray-500 dark:text-amber-300"
      />
      <UDropdownMenu
        :items="items"
        :content="{
          align: 'start',
          side: 'bottom',
          sideOffset: 8,
        }"
        :ui="{
          content: 'w-48',
        }"
      >
        <UButton
          label="Open"
          icon="i-lucide-menu"
          color="neutral"
          variant="outline"
        />
      </UDropdownMenu>
    </div>
  </header>
</template>
<script setup>
const items = ref([
  {
    label: "Profile",
    icon: "i-lucide-user",
  },
  {
    label: "Billing",
    icon: "i-lucide-credit-card",
  },
  {
    label: "Settings",
    icon: "i-lucide-cog",
  },
]);
</script>
