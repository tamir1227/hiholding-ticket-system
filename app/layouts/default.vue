<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const route = useRoute();
const router = useRouter();

// ӨӨРЧЛӨЛТ 1: useAuth-аас зөвхөн logout функцийг авна.
// user-ийг эндээс авахгүй, учир нь бид useUserProfile-ийг ашиглана.
const { logout } = useAuth();

// ӨӨРЧЛӨЛТ 2: user хувьсагчийг Global State буюу useUserProfile-тай холбоно.
// Ингэснээр Profile хуудсанд нэр/зураг солиход энд шууд өөрчлөгдөнө.
const user = useUserProfile();

// Нэвтэрсэн үед харагдах цэс
const dropdownItems = computed<DropdownMenuItem[][]>(() => [
  [
    {
      label: user.value?.name || user.value?.phone || "Хэрэглэгч",
      slot: "account",
      disabled: true, // Label учраас дарагдахгүй болгох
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

// Зүүн талын цэс (Хэвээрээ)
const menuItems = [
  {
    id: 1,
    title: "Ticket үүсгэх",
    icon: "i-lucide-plus-circle",
    to: "/create",
  },
  { id: 2, title: "Ticket жагсаалт", icon: "i-lucide-list", to: "/" },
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

// Display name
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
          >
            <template #leading>
              <UAvatar :src="user.avatar" :alt="user.name" size="2xs" />
            </template>
          </UButton>

          <template #account="{ item }">
            <div class="text-left w-full flex items-center gap-2">
              <UAvatar :src="user.avatar" size="xs" />
              <div>
                <p class="text-xs text-gray-500">Нэвтэрсэн</p>
                <p class="font-medium text-gray-900 dark:text-white truncate">
                  {{ item.label }}
                </p>
              </div>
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
