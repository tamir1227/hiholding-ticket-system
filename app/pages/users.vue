<script setup lang="ts">
import type { Row, TableColumn } from '@nuxt/ui'

// Toast ашиглах (Мэдэгдэл харуулах)
const toast = useToast()

// 1. COMPOSABLE ДУУДАХ
const { companies } = useCompanies()

const isOpen = ref(false)
const isEditOpen = ref(false)
const isDeleteOpen = ref(false)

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

// Table columns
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
    company: 'Zero-One',
    password: 'securepassword',
  },
  {
    id: 2,
    name: 'Дорж',
    email: 'dorj@example.com',
    role: 'User',
    company: 'HiBox',
    password: 'userpassword',
  },
])

// 2. COMPANY OPTIONS - console.log нэмэж шалгаарай
const companyOptions = computed(() => {
  const options = companies.value.map((c) => c.name)
  console.log('Company Options:', options) // Debug
  console.log('Companies:', companies.value) // Debug
  return options
})

const roleOptions = ref(['Admin', 'User'])

// Filter state
const searchQuery = ref('')
const selectedRole = ref<string | undefined>(undefined)
const selectedCompany = ref<string | undefined>(undefined)

// Filtered users computed property - console.log нэмсэн
const filteredUsers = computed(() => {
  let filtered = users.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    )
  }
  if (selectedRole.value) {
    filtered = filtered.filter((user) => user.role === selectedRole.value)
  }
  if (selectedCompany.value) {
    console.log('Filtering by company:', selectedCompany.value) // Debug
    filtered = filtered.filter((user) => {
      console.log(
        'User company:',
        user.company,
        'Selected:',
        selectedCompany.value,
      ) // Debug
      return user.company === selectedCompany.value
    })
  }

  return filtered
})

const clearFilters = () => {
  searchQuery.value = ''
  selectedRole.value = undefined
  selectedCompany.value = undefined
}

const hasActiveFilters = computed(() => {
  return !!(searchQuery.value || selectedRole.value || selectedCompany.value)
})

// Шинэ хэрэглэгч үүсгэх state
const newUser = ref({
  role: 'User',
  name: '',
  email: '',
  phone: '',
  password: '',
  company: '',
})

// Засах болон Устгах state
const editUser = ref<User | null>(null)
const deleteUser = ref<User | null>(null)

// --- FUNCTION: ХАДГАЛАХ ---
const saveUser = () => {
  if (!newUser.value.name || !newUser.value.email) {
    toast.add({ title: 'Нэр болон И-мэйл оруулна уу', color: 'error' })
    return
  }

  // Давхцахгүй ID үүсгэх
  const newId =
    users.value.length > 0 ? Math.max(...users.value.map((u) => u.id)) + 1 : 1

  users.value.push({
    id: newId,
    ...newUser.value,
  })

  isOpen.value = false

  // Form reset
  newUser.value = {
    name: '',
    email: '',
    role: 'User',
    phone: '',
    password: '',
    company: '',
  }

  toast.add({ title: 'Амжилттай нэмэгдлээ', color: 'success' })
}

// --- FUNCTION: ЗАСАХ ---
const openEditModal = (user: User) => {
  editUser.value = JSON.parse(JSON.stringify(user))
  if (editUser.value) editUser.value.password = ''
  isEditOpen.value = true
}

const updateUser = () => {
  if (!editUser.value || !editUser.value.name || !editUser.value.email) {
    toast.add({ title: 'Нэр болон И-мэйл оруулна уу', color: 'error' })
    return
  }

  const index = users.value.findIndex((u) => u.id === editUser.value!.id)

  if (index !== -1) {
    const updatedData = { ...editUser.value }

    if (!updatedData.password || updatedData.password.trim() === '') {
      updatedData.password = users.value[index].password
    }

    users.value[index] = updatedData
    toast.add({ title: 'Мэдээлэл шинэчлэгдлээ', color: 'success' })
  }

  isEditOpen.value = false
  editUser.value = null
}

// --- FUNCTION: УСТГАХ ---
const openDeleteModal = (user: User) => {
  deleteUser.value = user
  isDeleteOpen.value = true
}

const confirmDelete = () => {
  if (!deleteUser.value) return

  const index = users.value.findIndex((u) => u.id === deleteUser.value!.id)

  if (index !== -1) {
    users.value.splice(index, 1)
    toast.add({ title: 'Хэрэглэгч устгагдлаа', color: 'success' })
  }

  isDeleteOpen.value = false
  deleteUser.value = null
}

// Dropdown цэсний тохиргоо
const items = (row: Row<User>) => [
  [
    {
      label: 'Засах',
      icon: 'i-heroicons-pencil-square-20-solid',
      onSelect: () => openEditModal(row.original),
    },
  ],
  [
    {
      label: 'Устгах',
      icon: 'i-heroicons-trash-20-solid',
      color: 'error' as const,
      onSelect: () => openDeleteModal(row.original),
    },
  ],
]

// Watch selectedCompany for debugging
watch(selectedCompany, (newVal) => {
  console.log('Selected Company Changed:', newVal)
})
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
            :items="roleOptions"
            placeholder="Эрхээр шүүх"
            size="md"
            nullable
          >
            <template #default>
              <span v-if="selectedRole">{{ selectedRole }}</span>
              <span v-else class="text-muted">Эрхээр шүүх</span>
            </template>
          </USelectMenu>

          <USelectMenu
            v-model="selectedCompany"
            :items="companyOptions"
            placeholder="Компаниар шүүх"
            size="md"
            nullable
          >
            <template #default>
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

        <!-- Debug info -->
        <div class="text-xs text-gray-500 space-y-1">
          <p>Selected Company: {{ selectedCompany || 'none' }}</p>
          <p>Company Options: {{ companyOptions.join(', ') }}</p>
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

    <!-- Create Slideover -->
    <USlideover v-model:open="isOpen" title="Шинэ хэрэглэгч бүртгэх">
      <template #body>
        <form
          @submit.prevent="saveUser"
          autocomplete="off"
          class="space-y-5 p-4"
        >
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
        <div class="flex justify-end gap-3 p-4 border-t">
          <UButton
            label="Цуцлах"
            color="neutral"
            variant="ghost"
            @click="isOpen = false"
          />
          <UButton label="Хадгалах" @click="saveUser" />
        </div>
      </template>
    </USlideover>

    <!-- Edit Modal -->
    <UModal v-model:open="isEditOpen" title="Хэрэглэгч засах">
      <template #body>
        <form
          v-if="editUser"
          @submit.prevent="updateUser"
          autocomplete="off"
          class="space-y-5"
        >
          <UFormField label="Бүтэн нэр" required>
            <UInput
              v-model="editUser.name"
              placeholder="Нэрээ оруулна уу"
              icon="i-heroicons-user"
              class="w-full"
            />
          </UFormField>

          <UFormField label="И-мэйл хаяг" required>
            <UInput
              v-model="editUser.email"
              type="email"
              placeholder="email@example.com"
              icon="i-heroicons-envelope"
              class="w-full"
            />
          </UFormField>

          <UFormField label="Утасны дугаар">
            <UInput
              v-model="editUser.phone"
              type="tel"
              placeholder="9911xxxx"
              icon="i-heroicons-phone"
              class="w-full"
            />
          </UFormField>

          <UFormField label="Нууц үг">
            <UInput
              v-model="editUser.password"
              type="password"
              placeholder="Хоосон үлдээвэл өөрчлөгдөхгүй"
              icon="i-heroicons-lock-closed"
              class="w-full"
            />
          </UFormField>

          <UFormField label="Хэрэглэгчийн эрх">
            <USelectMenu
              v-model="editUser.role"
              :items="roleOptions"
              class="w-full"
            />
          </UFormField>

          <UFormField label="Компани">
            <USelectMenu
              v-model="editUser.company"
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
            @click="isEditOpen = false"
          />
          <UButton label="Шинэчлэх" @click="updateUser" />
        </div>
      </template>
    </UModal>

    <!-- Delete Confirmation Modal -->
    <UModal v-model:open="isDeleteOpen" title="Хэрэглэгч устгах">
      <template #body>
        <div class="space-y-4">
          <UAlert
            color="error"
            variant="soft"
            icon="i-heroicons-exclamation-triangle"
            title="Анхааруулга"
            description="Энэ үйлдлийг буцаах боломжгүй!"
          />

          <div
            v-if="deleteUser"
            class="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
          >
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Та дараах хэрэглэгчийг устгахдаа итгэлтэй байна уу?
            </p>
            <div class="space-y-1">
              <p class="text-sm font-semibold">{{ deleteUser.name }}</p>
              <p class="text-sm text-gray-500">{{ deleteUser.email }}</p>
              <UBadge
                :color="deleteUser.role === 'Admin' ? 'primary' : 'neutral'"
                variant="subtle"
                size="xs"
              >
                {{ deleteUser.role }}
              </UBadge>
            </div>
          </div>
        </div>
      </template>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton
            label="Цуцлах"
            color="neutral"
            variant="ghost"
            @click="isDeleteOpen = false"
          />
          <UButton
            label="Устгах"
            color="error"
            icon="i-heroicons-trash"
            @click="confirmDelete"
          />
        </div>
      </template>
    </UModal>
  </div>
</template>
