<script setup lang="ts">
const route = useRoute();

// Хажуугийн цэсний жагсаалт
const tickets = ref([
  {
    id: 2,
    title: "Тусламжийн хүсэлт нээх",
    icon: "i-lucide-plus-circle",
    link: "/my-request",
    to: "/zaavarchilgaa",
  },
  {
    id: 1,
    title: "Миний хүсэлтүүд",
    icon: "i-lucide-list",
    link: "/help/create",
    to: "/zaavarchilgaa",
  },
  {
    id: 3,
    title: "Зааварчилгаа",
    icon: "i-lucide-book-open",
    link: "/zaavarchilgaa",
  },
  {
    id: 4,
    title: "Түгээмэл асуултууд",
    icon: "i-lucide-help-circle",
    link: "/faq",
    to: "/zaavarchilgaa",
  },
]);
</script>

<template>
  <div class="min-h-screen bg-gray-50/50">
    <AppHeader />
    <UContainer>
      <div class="mb-8">
        <nav class="flex items-center space-x-2 text-sm text-gray-500 mb-2">
          <ULink to="/" class="hover:text-blue-600 transition">Үндсэн</ULink>
          <UIcon name="i-lucide-chevron-right" class="w-4 h-4" />
          <span class="text-gray-900 font-medium">Тусламжийн төв</span>
        </nav>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside class="lg:col-span-3">
          <UCard>
            <template #header>
              <h3 class="font-semibold text-gray-700 px-2">Цэс</h3>
            </template>
            <div class="flex flex-col space-y-1">
              <ULink
                v-for="item in tickets"
                :key="item.id"
                :to="item.link"
                class="group"
              >
                <div
                  :class="[
                    'flex items-center px-4 py-2.5 rounded-md transition-all duration-200 text-sm font-medium',
                    route.path === item.link
                      ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-100'
                      : 'text-gray-600 hover:bg-gray-100',
                  ]"
                >
                  <UIcon :name="item.icon" class="mr-3 w-5 h-5" />
                  {{ item.title }}
                </div>
              </ULink>
            </div>
          </UCard>

          <div
            class="mt-6 p-4 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-200"
          >
            <p class="text-xs uppercase font-bold opacity-80 mb-1">
              Яаралтай юу?
            </p>
            <p class="text-sm font-medium mb-3">
              Манай оператортой шууд холбогдоно уу.
            </p>
            <UButton size="xs" variant="solid" block> 7700-XXXX </UButton>
          </div>
        </aside>

        <main class="lg:col-span-9">
          <slot />
        </main>
      </div>
    </UContainer>
  </div>
</template>
