<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const route = useRoute();
const router = useRouter();
const { user, logout } = useAuth(); // useAuth ашиглана

// Нэвтэрсэн үед харагдах цэс
const dropdownItems = computed<DropdownMenuItem[][]>(() => [
  [
    {
      label: user.value?.name || user.value?.phone || "Хэрэглэгч",
      slot: "account",
      type: "label",
    },
  ],
  [
    {
      label: "Profile",
      icon: "i-lucide-user",
      to: "/profile",
    },
    {
      label: "Гарах",
      icon: "i-lucide-log-out",
      onSelect: async () => {
        await logout();
        await navigateTo("/login", { replace: true });
      },
    },
  ],
]);

// Зүүн талын цэс
const menuItems = [
  {
    id: 1,
    title: "Тусламжийн хүсэлт илгээх",
    icon: "i-lucide-plus-circle",
    to: "/create",
  },
  { id: 2, title: "Илгээсэн хүсэлтүүд", icon: "i-lucide-list", to: "/" },
  { id: 3, title: "Ирсэн хүсэлтүүд", icon: "i-lucide-inbox", to: "/incoming" },
  {
    id: 4,
    title: "Зааварчилгаа",
    icon: "i-lucide-book-open",
    to: "/zaavarchilgaa",
  },
  {
    id: 5,
    title: "Түгээмэл асуултууд",
    icon: "i-lucide-help-circle",
    to: "/faq",
  },
];

// Display name - shows name or phone as fallback
const displayName = computed(() => {
  return user.value?.name || user.value?.phone || "Бүртгэл";
});
</script>

<template>
  <div class="min-h-screen bg-gray-50/50">
    <header
      class="bg-white border-b h-16 flex items-center justify-between px-6 mb-6 sticky top-0 z-50"
    >
      <div class="font-bold text-gray-700 text-xl">Zero One</div>

      <div>
        <UDropdownMenu
          v-if="user"
          :items="dropdownItems"
          :content="{ align: 'end' }"
        >
          <UButton
            color="neutral"
            variant="ghost"
            :label="displayName"
            trailing-icon="i-heroicons-chevron-down-20-solid"
            icon="i-lucide-user-circle"
          />

          <template #account="{ item }">
            <div class="text-left w-full">
              <p class="text-xs text-gray-500">Нэвтэрсэн</p>
              <p class="font-medium text-gray-900 dark:text-white truncate">
                {{ item.label }}
              </p>
            </div>
          </template>
        </UDropdownMenu>

        <UButton
          v-else
          to="/login"
          color="neutral"
          variant="solid"
          icon="i-lucide-log-in"
          label="Нэвтрэх"
        />
      </div>
    </header>

    <div class="px-6 pb-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside class="lg:col-span-2 sticky top-24 self-start">
          <UCard :ui="{ body: { padding: 'p-2' } }">
            <div class="flex flex-col space-y-1">
              <ULink
                v-for="item in menuItems"
                :key="item.id"
                :to="item.to"
                active-class="bg-blue-50 text-blue-700 ring-1 ring-blue-100"
                inactive-class="text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                class="flex items-center px-3 py-2.5 rounded-md transition-all duration-200 text-sm font-medium"
              >
                <UIcon :name="item.icon" class="mr-3 w-5 h-5" />
                {{ item.title }}
              </ULink>
            </div>
          </UCard>
        </aside>

        <main class="lg:col-span-10">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
