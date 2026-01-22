<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'

// Define Request type
type Request = {
  id: number
  user: string
  email: string
  type: string
  date: string
  status: 'Pending' | 'Approved' | 'Rejected'
  company: 'HiCargo' | 'HiBox' | 'Zero-One'
}

// Import data (or define it here)
const requests = ref<Request[]>([
  {
    id: 101,
    user: 'Бат-Эрдэнэ',
    email: 'bat@test.mn',
    type: 'Бүртгэл баталгаажуулах',
    date: '2024-03-15 10:30',
    status: 'Pending',
    company: 'HiBox',
  },
  {
    id: 102,
    user: 'Сарангэрэл',
    email: 'saraa@test.mn',
    type: 'Нууц үг сэргээх',
    date: '2024-03-14 15:45',
    status: 'Approved',
    company: 'HiBox',
  },
  {
    id: 103,
    user: 'Ган-Од',
    email: 'ganaa@test.mn',
    type: 'Эрх нэмэгдүүлэх',
    date: '2024-03-14 09:20',
    status: 'Pending',
    company: 'Zero-One',
  },
  {
    id: 104,
    user: 'Хулан',
    email: 'khulan@test.mn',
    type: 'Имэйл солих',
    date: '2024-03-13 11:00',
    status: 'Rejected',
    company: 'HiCargo',
  },
])

// Get route and router
const route = useRoute()
const router = useRouter()

// Filter state synced with URL query params
const searchQuery = computed({
  get: () => (route.query.q as string) || '',
  set: (value) => updateQuery({ q: value || undefined }),
})

const selectedStatus = computed({
  get: () => (route.query.status as Request['status']) || null,
  set: (v: any) => {
    const statusValue = typeof v === 'object' && v !== null ? v.value : v

    // URL-аа шинэчилнэ
    updateQuery({ status: statusValue || undefined })
  },
})

const selectedCompany = computed({
  get: () => (route.query.company as Request['company']) || null,
  set: (value) => updateQuery({ company: value || undefined }),
})

const selectedDate = computed({
  get: () => (route.query.date as string) || null,
  set: (value) => updateQuery({ date: value || undefined }),
})

// Update URL query params
const updateQuery = (params: Record<string, string | undefined>) => {
  router.push({
    query: {
      ...route.query,
      ...params,
    },
  })
}

// Options
const statusOptions = [
  { label: 'Хүлээгдэж буй', value: 'Pending' },
  { label: 'Зөвшөөрсөн', value: 'Approved' },
  { label: 'Цуцалсан', value: 'Rejected' },
] as any

const companyOptions = ['HiCargo', 'HiBox', 'Zero-One']

// Filtered requests
const filteredRequests = computed(() => {
  let filtered = requests.value

  // Search filter (user, email)
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(
      (req) =>
        req.user.toLowerCase().includes(query) ||
        req.email.toLowerCase().includes(query),
    )
  }

  // Status filter
  if (selectedStatus.value) {
    filtered = filtered.filter((req) => req.status === selectedStatus.value)
  }

  // Company filter
  if (selectedCompany.value) {
    filtered = filtered.filter((req) => req.company === selectedCompany.value)
  }

  // Date filter
  if (selectedDate.value) {
    filtered = filtered.filter((req) => {
      const reqDate = req.date.split(' ')[0] // Get date part only
      return reqDate === selectedDate.value
    })
  }

  return filtered
})

// Clear all filters
const clearFilters = () => {
  router.push({ query: {} })
}

// Check if any filter is active
const hasActiveFilters = computed(() => {
  return !!(
    searchQuery.value ||
    selectedStatus.value ||
    selectedCompany.value ||
    selectedDate.value
  )
})

const columns: TableColumn<Request>[] = [
  { accessorKey: 'user', header: 'Хэрэглэгч' },
  { accessorKey: 'type', header: 'Төрөл' },
  { accessorKey: 'date', header: 'Огноо' },
  { accessorKey: 'status', header: 'Төлөв' },
  { accessorKey: 'company', header: 'Компани' },
  {
    id: 'actions',
    header: 'Үйлдэл',
    meta: {
      class: {
        td: 'text-right',
      },
    },
  },
]

const getStatusColor = (status: Request['status']) => {
  switch (status) {
    case 'Approved':
      return 'success' as const
    case 'Rejected':
      return 'error' as const
    case 'Pending':
      return 'warning' as const
    default:
      return 'neutral' as const
  }
}

const getStatusLabel = (status: Request['status']) => {
  switch (status) {
    case 'Approved':
      return 'Зөвшөөрсөн'
    case 'Rejected':
      return 'Цуцалсан'
    case 'Pending':
      return 'Хүлээгдэж буй'
    default:
      return status
  }
}

const handleAction = (id: number, newStatus: Request['status']) => {
  const req = requests.value.find((r) => r.id === id)
  if (req) {
    req.status = newStatus
  }
}
</script>

<template>
  <div class="p-6 space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold">Ирсэн хүсэлтүүд</h2>
        <p class="text-sm text-muted mt-1">
          Хэрэглэгчдийн хүсэлтүүдийг удирдах хэсэг
        </p>
      </div>
    </div>

    <UCard :ui="{ body: 'p-0', header: 'p-4 sm:p-6' }">
      <template #header>
        <div class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <UInput
              :model-value="searchQuery"
              @update:model-value="searchQuery = $event"
              icon="i-heroicons-magnifying-glass"
              placeholder="Хэрэглэгч, и-мэйл хайх..."
              size="md"
              class="w-full"
            />

            <USelectMenu
              v-model="selectedStatus"
              :items="statusOptions as any"
              option-attribute="value"
              value-attribute="label"
              placeholder="Төлөв сонгох"
              class="w-full"
              nullable
            >
              <template #label>
                <span v-if="selectedStatus" class="truncate">
                  {{
                    statusOptions.find((s) => s.value === selectedStatus)?.label
                  }}
                </span>
                <span v-else class="text-gray-500">Төлөв сонгох</span>
              </template>
            </USelectMenu>

            <USelectMenu
              v-model="selectedCompany"
              :items="companyOptions"
              placeholder="Компани сонгох"
              class="w-full"
              nullable
            >
              <template #label>
                <span v-if="selectedCompany" class="truncate">{{
                  selectedCompany
                }}</span>
                <span v-else class="text-gray-500">Компани сонгох</span>
              </template>
            </USelectMenu>

            <UInput
              :model-value="selectedDate"
              @update:model-value="selectedDate = $event"
              type="date"
              icon="i-heroicons-calendar"
              placeholder="Огноо"
              size="md"
              class="w-full"
            />
          </div>

          <div
            class="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-4 mt-4"
          >
            <span class="text-sm text-muted">
              Нийт илэрц:
              <span class="font-medium text-primary">{{
                filteredRequests.length
              }}</span>
            </span>

            <UButton
              v-if="hasActiveFilters"
              icon="i-heroicons-x-mark"
              label="Шүүлтүүр цэвэрлэх"
              color="neutral"
              variant="ghost"
              size="sm"
              @click="clearFilters"
            />
          </div>
        </div>
      </template>

      <UTable :columns="columns" :data="filteredRequests">
        <template #user-cell="{ row }">
          <div>
            <div class="font-medium">{{ row.getValue('user') }}</div>
            <div class="text-xs text-gray-500">{{ row.original.email }}</div>
          </div>
        </template>

        <template #status-cell="{ row }">
          <UBadge
            :color="getStatusColor(row.getValue('status'))"
            variant="subtle"
            size="sm"
          >
            {{ getStatusLabel(row.getValue('status')) }}
          </UBadge>
        </template>

        <template #actions-cell="{ row }">
          <div class="flex gap-2 items-center justify-end">
            <UTooltip text="Чатлах">
              <UButton
                icon="i-heroicons-chat-bubble-left-right"
                color="primary"
                variant="soft"
                size="xs"
                :to="`/requests/${row.original.id}`"
              />
            </UTooltip>
            <div v-if="row.original.status === 'Pending'" class="flex gap-2">
              <UTooltip text="Зөвшөөрсөн">
                <UButton
                  icon="i-heroicons-check"
                  color="success"
                  variant="ghost"
                  size="xs"
                  @click="handleAction(row.original.id, 'Approved')"
                />
              </UTooltip>
              <UTooltip text="Цуцлах">
                <UButton
                  icon="i-heroicons-x-mark"
                  color="error"
                  variant="ghost"
                  size="xs"
                  @click="handleAction(row.original.id, 'Rejected')"
                />
              </UTooltip>
            </div>
          </div>
        </template>

        <template #empty>
          <div class="flex flex-col items-center justify-center py-12">
            <UIcon name="i-heroicons-inbox" class="size-12 text-muted mb-4" />
            <p class="text-sm font-medium text-default">Хүсэлт олдсонгүй</p>
            <p class="text-sm text-muted mt-1">
              {{
                hasActiveFilters
                  ? 'Шүүлтийн нөхцөлөө өөрчилж үзнэ үү'
                  : 'Одоогоор хүсэлт байхгүй байна'
              }}
            </p>
            <UButton
              v-if="hasActiveFilters"
              label="Шүүлтүүр цэвэрлэх"
              color="neutral"
              variant="outline"
              class="mt-4"
              @click="clearFilters"
            />
          </div>
        </template>
      </UTable>
    </UCard>
  </div>
</template>
