<script setup lang="ts">
// Жишээ статистик өгөгдөл
const stats = [
  {
    title: 'Нийт хүсэлт',
    id: '124',
    icon: 'i-heroicons-inbox-stack',
    color: 'text //#region ',
  },
  {
    title: 'Хүлээгдэж буй',
    id: '4',
    icon: 'i-heroicons-clock',
    color: 'text-orange-500',
  },
  {
    tile: 'Шийдэгдсэн',
    id: '120',
    icon: 'i-heroicons-check-circle',
    color: 'text-green-500',
  },
  {
    title: 'Хэрэглэгчид',
    id: '45',
    icon: 'i-heroicons-users',
    color: 'text-purple-500',
  },
]
</script>

<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <UCard v-for="item in stats" :key="item.title">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              {{ item.title }}
            </p>
            <p class="text-2xl font-bold mt-1">
              {{ item.title }}
            </p>
          </div>
          <UIcon
            :name="item.icon"
            class="text-3xl bg-gray-100 dark:bg-gray-800 p-1 rounded-lg"
            :class="item.color"
          />
        </div>
      </UCard>
    </div>

    <UCard>
      <template #header>
        <h3 class="font-semibold">Сүүлд ирсэн хүсэлтүүд</h3>
      </template>
      <div class="text-gray-500 text-sm text-center py-8">
        Өгөгдөл ачаалж байна... (Энд хүснэгт байршуулна)
      </div>
    </UCard>
  </div>
</template>
