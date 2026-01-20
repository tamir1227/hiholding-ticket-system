<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'

// 1. COMPOSABLE ДУУДАХ
const { companies } = useCompanies() // Global state-ээс компаниудаа авна

const isOpen = ref(false)

// Define user type
type User = {
  id: number
  name: string
  email: string
  role: string
  phone?: string
  password?: string
  company?: string
}

// Table columns with proper typing
const columns: TableColumn<User>[] = [
  { accessorKey: 'role', header: 'Эрх' },
  { accessorKey: 'name', header: 'Нэр' },
  { accessorKey: 'email', header: 'И-мэйл' },
  { accessorKey: 'phone', header: 'Утас' },
  { accessorKey: 'password', header: 'Нууц үг' },
  { accessorKey: 'company', header: 'Компани' },
  {
    id: 'actions',
    header: '',
    meta: {
      class: {
        td: 'text-right',
      },
    },
  },
]

// User data (Жишээ өгөгдөл)
const users = ref<User[]>([
  {
    id: 1,
    name: 'Админ Тамир',
    email: 'admin@zeroone.mn',
    role: 'Admin',
    company: 'ZeroOne',
  },
  {
    id: 2,
    name: 'Дорж',
    email: 'dorj@example.com',
    role: 'User',
    company: 'HiCargo', // Жишээ: Компанийн нэрээр хадгалж байна
  },
])

// 2. COMPANY OPTIONS -ийг ДИНАМИК БОЛГОХ
// Өмнөх hardcoded array-г устгаад computed болгоно.
// Бидний user data дээр компани нь НЭРЭЭРЭЭ (string) байгаа тул
// object-оос зөвхөн name-ийг нь салгаж авч байна.
const companyOptions = computed(() => {
  return companies.value.map((c) => c.name)
})

const roleOptions = ref(['Admin', 'User'])

// Filter state
const searchQuery = ref('')
const selectedRole = ref<string | null>(null)
const selectedCompany = ref<string | null>(null)

// Filtered users computed property
const filteredUsers = computed(() => {
  let filtered = users.value

  // Search filter (name, email)
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    )
  }

  // Role filter
  if (selectedRole.value) {
    filtered = filtered.filter((user) => user.role === selectedRole.value)
  }

  // Company filter
  if (selectedCompany.value) {
    filtered = filtered.filter((user) => user.company === selectedCompany.value)
  }

  return filtered
})

// Clear all filters
const clearFilters = () => {
  searchQuery.value = ''
  selectedRole.value = null
  selectedCompany.value = null
}

// Check if any filter is active
const hasActiveFilters = computed(() => {
  return !!(searchQuery.value || selectedRole.value || selectedCompany.value)
})

// New user form state
const newUser = ref({
  role: 'User',
  name: '',
  email: '',
  phone: '',
  password: '',
  company: '',
})

// Save user function
const saveUser = () => {
  if (!newUser.value.name || !newUser.value.email) return

  users.value.push({
    id: users.value.length + 1,
    ...newUser.value,
  })
  isOpen.value = false
  newUser.value = {
    name: '',
    email: '',
    role: 'User',
    phone: '',
    password: '',
    company: '',
  }
}

// Actions dropdown items
const items = (row: any) => [
  [{ label: 'Засах', icon: 'i-heroicons-pencil-square-20-solid' }],
  [
    {
      label: 'Устгах',
      icon: 'i-heroicons-trash-20-solid',
      color: 'error' as const,
    },
  ],
]
</script>

<template>
  <div class="p-6 space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
          Хэрэглэгчид
        </h2>
        <p class="text-sm text-gray-500">
          Системийн хэрэглэгчдийг удирдах хэсэг
        </p>
      </div>
      <UButton
        icon="i-heroicons-plus"
        label="Хэрэглэгч нэмэх"
        size="lg"
        @click="isOpen = true"
      />
    </div>

    <UCard>
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold">Шүүлтүүр</h3>
          <UButton
            v-if="hasActiveFilters"
            label="Цэвэрлэх"
            icon="i-heroicons-x-mark"
            color="neutral"
            variant="ghost"
            size="xs"
            @click="clearFilters"
          />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <UInput
            v-model="searchQuery"
            icon="i-heroicons-magnifying-glass"
            placeholder="Нэр, и-мэйлээр хайх..."
            size="md"
          />

          <USelectMenu
            v-model="selectedRole"
            :items="[null, ...roleOptions]"
            placeholder="Эрхээр шүүх"
            size="md"
            nullable
          >
            <template #label>
              <span v-if="selectedRole">{{ selectedRole }}</span>
              <span v-else class="text-muted">Эрхээр шүүх</span>
            </template>
          </USelectMenu>

          <USelectMenu
            v-model="selectedCompany"
            :items="[null, ...companyOptions]"
            placeholder="Компаниар шүүх"
            size="md"
            nullable
          >
            <template #label>
              <span v-if="selectedCompany">{{ selectedCompany }}</span>
              <span v-else class="text-muted">Компаниар шүүх</span>
            </template>
          </USelectMenu>
        </div>

        <div class="flex items-center justify-between text-sm text-muted">
          <span>{{ filteredUsers.length }} хэрэглэгч олдлоо</span>
          <span v-if="hasActiveFilters" class="text-xs">
            <UBadge color="primary" variant="soft">
              {{
                [searchQuery, selectedRole, selectedCompany].filter(Boolean)
                  .length
              }}
              шүүлтүүр идэвхтэй
            </UBadge>
          </span>
        </div>
      </div>
    </UCard>

    <UCard :ui="{ body: 'p-0' }">
      <UTable :data="filteredUsers" :columns="columns">
        <template #role-cell="{ row }">
          <UBadge
            :color="row.original.role === 'Admin' ? 'primary' : 'neutral'"
            variant="subtle"
          >
            {{ row.original.role }}
          </UBadge>
        </template>
        <template #actions-cell="{ row }">
          <UDropdownMenu :items="items(row)">
            <UButton
              icon="i-heroicons-ellipsis-horizontal-20-solid"
              color="neutral"
              variant="ghost"
            />
          </UDropdownMenu>
        </template>

        <template #empty>
          <div class="flex flex-col items-center justify-center py-12">
            <UIcon
              name="i-heroicons-user-group"
              class="size-12 text-muted mb-4"
            />
            <p class="text-sm font-medium text-default">Хэрэглэгч олдсонгүй</p>
            <p class="text-sm text-muted mt-1">
              Шүүлтийн нөхцөлөө өөрчилж үзнэ үү
            </p>
            <UButton
              v-if="hasActiveFilters"
              label="Шүүлтүүрийг цэвэрлэх"
              color="neutral"
              variant="outline"
              class="mt-4"
              @click="clearFilters"
            />
          </div>
        </template>
      </UTable>
    </UCard>

    <UModal v-model:open="isOpen" title="Шинэ хэрэглэгч бүртгэх">
      <template #body>
        <form @submit.prevent="saveUser" autocomplete="off" class="space-y-5">
          <input
            type="text"
            name="fakeusernameremembered"
            style="display: none"
            tabindex="-1"
          />
          <input
            type="password"
            name="fakepasswordremembered"
            style="display: none"
            tabindex="-1"
          />

          <UFormField label="Бүтэн нэр" required>
            <UInput
              v-model="newUser.name"
              name="new_user_full_name_xy"
              placeholder="Нэрээ оруулна уу"
              icon="i-heroicons-user"
              class="w-full"
            />
          </UFormField>

          <UFormField label="И-мэйл хаяг" required>
            <UInput
              v-model="newUser.email"
              type="email"
              name="new_user_email_address_xy"
              placeholder="email@example.com"
              icon="i-heroicons-envelope"
              class="w-full"
            />
          </UFormField>

          <UFormField label="Утасны дугаар" required>
            <UInput
              v-model="newUser.phone"
              type="tel"
              name="user_phone_number"
              placeholder="9911xxxx"
              icon="i-heroicons-phone"
              class="w-full"
              autocomplete="off"
            />
          </UFormField>

          <UFormField label="Нууц үг" required>
            <UInput
              v-model="newUser.password"
              type="password"
              name="new_user_password"
              placeholder="******"
              icon="i-heroicons-lock-closed"
              class="w-full"
              autocomplete="new-password"
            />
          </UFormField>

          <UFormField label="Хэрэглэгчийн эрх">
            <USelectMenu
              v-model="newUser.role"
              :items="roleOptions"
              class="w-full"
            />
          </UFormField>

          <UFormField label="Компани">
            <USelectMenu
              v-model="newUser.company"
              :items="companyOptions"
              placeholder="Компани сонгох"
              class="w-full"
            />
          </UFormField>
        </form>
      </template>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton
            label="Цуцлах"
            color="neutral"
            variant="ghost"
            @click="isOpen = false"
          />
          <UButton label="Хадгалах" @click="saveUser" />
        </div>
      </template>
    </UModal>
  </div>
</template>
