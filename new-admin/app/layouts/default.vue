<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const router = useRouter()

const links = [
  {
    label: 'Хянах самбар',
    icon: 'i-heroicons-home',
    to: '/',
  },
  {
    label: 'Ирсэн хүсэлтүүд',
    icon: 'i-heroicons-inbox',
    to: '/requests/incoming',
    badge: 'Шинэ',
  },
  {
    label: 'Хэрэглэгчид',
    icon: 'i-heroicons-users',
    to: '/users',
  },
]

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
          <span>Admin System</span>
        </div>

        <UNavigationMenu :items="links" orientation="vertical" class="flex-1" />

        <div class="mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
          <UDropdownMenu
            :items="userDropdownItems"
            :content="{ align: 'end', side: 'top' }"
            class="w-full"
          >
            <div
              class="flex items-center gap-3 px-2 py-2 w-full hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors"
            >
              <UAvatar
                src="https://avatars.githubusercontent.com/u/739984?v=4"
                size="sm"
              />
              <div class="text-sm truncate flex-1 text-left">
                <p class="font-medium text-gray-900 dark:text-white">Админ</p>
                <p class="text-xs text-gray-500">admin@zeroone.mn</p>
              </div>
              <UIcon
                name="i-heroicons-ellipsis-vertical"
                class="text-gray-400"
              />
            </div>

            <template #account="{ item }">
              <div class="text-left w-full">
                <p class="text-xs text-gray-500">Нэвтэрсэн хаяг</p>
                <p class="font-medium text-gray-900 dark:text-white truncate">
                  {{ item.label }}
                </p>
              </div>
            </template>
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
