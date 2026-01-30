<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
const user = useUserProfile()
const router = useRouter()
const cookie = useCookie('user-data')

const loggedUser: any = computed(() => cookie.value ?? null)

const userLinks = [
  {
    label: 'Хянах самбар',
    icon: 'i-heroicons-home',
    to: '/',
  },
  {
    label: 'Ticket үүсгэх',
    icon: 'i-heroicons-plus',
    to: '/requests/create',
  },
  {
    label: 'Ирсэн хүсэлтүүд',
    icon: 'i-heroicons-inbox',
    to: '/requests/incoming',
    badge: 'Шинэ',
  },
  {
    label: 'Миний хүсэлт',
    icon: 'i-heroicons-paper-airplane',
    to: '/requests/my-requests/',
  },
]

const adminLinks = [
  {
    label: 'Хэрэглэгчид',
    icon: 'i-heroicons-users',
    to: '/users',
  },
  {
    label: 'Байгууллага', // Шинэ цэс
    icon: 'i-heroicons-building-office', // Тохирох айкон (building-office, building-library гэх мэт байж болно)
    to: '/organizations', // Шилжих зам
  },
]

const links = computed(() => {
  if (loggedUser.value?.role === 'ADMIN') return [...userLinks, ...adminLinks]
  return [...userLinks]
})

// Доод талын цэсний сонголтууд
const userDropdownItems = ref<DropdownMenuItem[][]>([
  [
    {
      label: 'admin@zeroone.mn',
      slot: 'account',
      disabled: true,
    },
  ],
  [
    {
      label: 'Profile',
      icon: 'i-lucide-user',
      // Profile руу шилжих бол энд bas to: '/profile' гэж өгч болно
      to: '/profile',
    },
    {
      label: 'Гарах',
      icon: 'i-lucide-log-out',
      // ЭНД ӨӨРЧЛӨЛТ ОРСОН:
      onSelect: () => {
        router.push('/login')
      },
    },
  ],
])
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
    <aside
      class="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-y-auto hidden md:block"
    >
      <div class="p-4 flex flex-col h-full">
        <div class="mb-8 px-2 flex items-center gap-2 font-bold text-primary">
          <UIcon name="i-heroicons-computer-desktop" class="w-6 h-6" />
          <span>Ticket System</span>
        </div>

        <UNavigationMenu :items="links" orientation="vertical" class="flex-1" />

        <div class="mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
          <UDropdownMenu
            :items="userDropdownItems"
            :content="{ align: 'end', side: 'top' }"
            class="w-full"
          >
            <div class="flex items-center gap-3 px-4 py-3">
              <UAvatar :src="user.avatar" :alt="user.name" size="sm" />

              <div class="flex-1 min-w-0">
                <p
                  class="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-primary-600"
                >
                  {{ loggedUser?.username || user?.name || 'Хэрэглэгч' }}
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {{ loggedUser?.email || user?.email }}
                </p>
              </div>
            </div>
          </UDropdownMenu>
        </div>
      </div>
    </aside>

    <main class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <header
        class="h-14 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-between px-4"
      >
        <h1 class="font-semibold text-gray-900 dark:text-white">
          Хянах самбар
        </h1>
        <div class="flex items-center gap-2">
          <UColorModeButton />
          <UButton icon="i-heroicons-bell" color="neutral" variant="ghost" />
        </div>
      </header>

      <div class="flex-1 overflow-y-auto p-6">
        <slot />
      </div>
    </main>
  </div>
</template>
