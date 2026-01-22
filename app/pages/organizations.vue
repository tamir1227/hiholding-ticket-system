<script setup lang="ts">
import type { Row } from '@nuxt/ui'
import { z } from 'zod'

const router = useRouter()
const toast = useToast()
const loading = ref(false)
const isOpen = ref(false)
const isEditOpen = ref(false)
const isDeleteOpen = ref(false)

// Define Company type
type Company = {
  name: string
  email: string
  phone: string
  address: string
}

// 1. COMPOSABLE
const { addCompany, companies } = useCompanies()

// State for edit and delete
const editingCompany = ref<Company | null>(null)
const deletingCompany = ref<Company | null>(null)

// 2. TABLE COLUMNS
const columns = [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Нэр',
  },
  {
    id: 'email',
    accessorKey: 'email',
    header: 'Имэйл',
  },
  {
    id: 'phone',
    accessorKey: 'phone',
    header: 'Утас',
  },
  {
    id: 'address',
    accessorKey: 'address',
    header: 'Хаяг',
  },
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

// 3. VALIDATION SCHEMA
const schema = z.object({
  name: z.string().min(2, 'Байгууллагын нэр дор хаяж 2 үсэгтэй байна'),
  email: z.string().email('Имэйл хаяг буруу байна'),
  phone: z.string().min(8, 'Утасны дугаар дор хаяж 8 оронтой байна'),
  address: z.string().min(5, 'Хаяг тодорхой бичнэ үү'),
})

type Schema = z.output<typeof schema>

// 4. FORM STATE
const state = ref<Schema>({
  name: '',
  email: '',
  phone: '',
  address: '',
})

// Edit form state
const editState = ref<Schema>({
  name: '',
  email: '',
  phone: '',
  address: '',
})

// 5. SUBMIT HANDLER (CREATE)
const onSubmit = async (event: FormSubmitEvent<Schema>) => {
  const data = event.data
  loading.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 800))

    addCompany({
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
    })

    toast.add({
      title: 'Амжилттай',
      description: `"${data.name}" байгууллага бүртгэгдлээ.`,
      color: 'success',
      icon: 'i-heroicons-check-circle',
    })

    state.value = { name: '', email: '', phone: '', address: '' }
    isOpen.value = false
  } catch (error) {
    console.error('Error creating organization:', error)
    toast.add({
      title: 'Алдаа гарлаа',
      description: 'Байгууллага бүртгэхэд алдаа гарлаа.',
      color: 'error',
      icon: 'i-heroicons-exclamation-circle',
    })
  } finally {
    loading.value = false
  }
}

// 6. EDIT HANDLERS
const openEditModal = (company: Company) => {
  editingCompany.value = { ...company }
  editState.value = {
    name: company.name,
    email: company.email,
    phone: company.phone,
    address: company.address,
  }
  isEditOpen.value = true
}

const onEditSubmit = async (event: FormSubmitEvent<Schema>) => {
  if (!editingCompany.value) return
  const data = event.data
  loading.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 800))

    const index = companies.value.findIndex(
      (c) => c.name === editingCompany.value!.name,
    )

    if (index !== -1) {
      companies.value[index] = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
      }
    }

    toast.add({
      title: 'Амжилттай',
      description: `"${data.name}" байгууллага шинэчлэгдлээ.`,
      color: 'success',
      icon: 'i-heroicons-check-circle',
    })

    isEditOpen.value = false
    editingCompany.value = null
  } catch (error) {
    console.error('Error updating organization:', error)
    toast.add({
      title: 'Алдаа гарлаа',
      description: 'Байгууллага шинэчлэхэд алдаа гарлаа.',
      color: 'error',
      icon: 'i-heroicons-exclamation-circle',
    })
  } finally {
    loading.value = false
  }
}

// 7. DELETE HANDLERS
const openDeleteModal = (company: Company) => {
  deletingCompany.value = company
  isDeleteOpen.value = true
}

const confirmDelete = async () => {
  if (!deletingCompany.value) return
  loading.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const index = companies.value.findIndex(
      (c) => c.name === deletingCompany.value!.name,
    )

    if (index !== -1) {
      companies.value.splice(index, 1)
    }

    toast.add({
      title: 'Амжилттай',
      description: `"${deletingCompany.value.name}" байгууллага устгагдлаа.`,
      color: 'success',
      icon: 'i-heroicons-check-circle',
    })

    isDeleteOpen.value = false
    deletingCompany.value = null
  } catch (error) {
    console.error('Error deleting organization:', error)
    toast.add({
      title: 'Алдаа гарлаа',
      description: 'Байгууллага устгахад алдаа гарлаа.',
      color: 'error',
      icon: 'i-heroicons-exclamation-circle',
    })
  } finally {
    loading.value = false
  }
}

// 8. DROPDOWN ITEMS
const dropdownItems = (row: Row<Company>) => [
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

const handleCancel = () => {
  router.back()
}
</script>

<template>
  <div class="max-w-100xl mx-auto py-8 px-4 space-y-8">
    <div>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
            Байгууллагууд ({{ companies.length }})
          </h1>
          <p class="text-gray-500 text-sm mt-1">
            Систем дэх бүх байгууллагуудын жагсаалт
          </p>
        </div>
        <div class="flex items-center gap-3">
          <UButton
            icon="i-heroicons-plus"
            label="Байгууллага нэмэх"
            color="primary"
            @click="isOpen = true"
          />
          <UButton
            icon="i-heroicons-arrow-left"
            variant="ghost"
            color="neutral"
            label="Буцах"
            @click="handleCancel"
          />
        </div>
      </div>

      <UCard :ui="{ body: 'p-0' }">
        <div
          v-if="companies.length === 0"
          class="p-8 text-center text-gray-500"
        >
          <UIcon
            name="i-heroicons-clipboard-document-list"
            class="w-10 h-10 mx-auto mb-2 opacity-50"
          />
          <p>Одоогоор бүртгэлтэй байгууллага байхгүй байна.</p>
        </div>

        <UTable v-else :data="companies" :columns="columns">
          <template #actions-cell="{ row }">
            <UDropdownMenu :items="dropdownItems(row)">
              <UButton
                icon="i-heroicons-ellipsis-horizontal-20-solid"
                color="neutral"
                variant="ghost"
              />
            </UDropdownMenu>
          </template>
        </UTable>
      </UCard>
    </div>

    <UModal v-model:open="isOpen" :ui="{ width: 'w-full sm:max-w-lg' }">
      <template #header>
        <div
          class="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700"
        >
          <h3
            class="text-base font-semibold leading-6 text-gray-900 dark:text-white"
          >
            Шинэ байгууллага бүртгэх
          </h3>
          <UButton
            color="info"
            variant="ghost"
            icon="i-heroicons-x-mark-20-solid"
            class="-my-1"
            @click="isOpen = false"
          />
        </div>
      </template>

      <template #body>
        <UForm :schema="schema" :state="state" @submit="onSubmit" class="p-6">
          <div class="grid grid-cols-1 gap-5">
            <UFormField label="Байгууллагын нэр" name="name" required>
              <UInput
                v-model="state.name"
                placeholder="Жишээ: Zero-One"
                icon="i-heroicons-building-office"
                size="md"
                class="w-full"
              />
            </UFormField>

            <UFormField label="Имэйл хаяг" name="email" required>
              <UInput
                v-model="state.email"
                type="email"
                placeholder="contact@company.mn"
                icon="i-heroicons-envelope"
                size="md"
                class="w-full"
              />
            </UFormField>

            <UFormField label="Утасны дугаар" name="phone" required>
              <UInput
                v-model="state.phone"
                type="tel"
                placeholder="7711-xxxx"
                icon="i-heroicons-phone"
                size="md"
                class="w-full"
              />
            </UFormField>

            <UFormField label="Хаяг" name="address" required>
              <UInput
                v-model="state.address"
                placeholder="Дүүрэг, хороо, байр..."
                icon="i-heroicons-map-pin"
                size="md"
                class="w-full"
              />
            </UFormField>
          </div>

          <div class="flex items-center justify-end gap-3 mt-8">
            <UButton
              label="Цуцлах"
              color="neutral"
              variant="ghost"
              @click="isOpen = false"
            />
            <UButton
              type="submit"
              label="Бүртгэх"
              color="primary"
              variant="solid"
              icon="i-heroicons-check"
              :loading="loading"
              :disabled="loading"
            />
          </div>
        </UForm>
      </template>
    </UModal>

    <UModal v-model:open="isEditOpen" :ui="{ width: 'w-full sm:max-w-lg' }">
      <template #header>
        <div
          class="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700"
        >
          <h3
            class="text-base font-semibold leading-6 text-gray-900 dark:text-white"
          >
            Байгууллага засах
          </h3>
          <UButton
            color="info"
            variant="ghost"
            icon="i-heroicons-x-mark-20-solid"
            class="-my-1"
            @click="isEditOpen = false"
          />
        </div>
      </template>

      <template #body>
        <UForm
          :schema="schema"
          :state="editState"
          @submit="onEditSubmit"
          class="p-6"
        >
          <div class="grid grid-cols-1 gap-5">
            <UFormField label="Байгууллагын нэр" name="name" required>
              <UInput
                v-model="editState.name"
                placeholder="Жишээ: Zero-One"
                icon="i-heroicons-building-office"
                size="md"
                class="w-full"
              />
            </UFormField>

            <UFormField label="Имэйл хаяг" name="email" required>
              <UInput
                v-model="editState.email"
                type="email"
                placeholder="contact@company.mn"
                icon="i-heroicons-envelope"
                size="md"
                class="w-full"
              />
            </UFormField>

            <UFormField label="Утасны дугаар" name="phone" required>
              <UInput
                v-model="editState.phone"
                type="tel"
                placeholder="7711-xxxx"
                icon="i-heroicons-phone"
                size="md"
                class="w-full"
              />
            </UFormField>

            <UFormField label="Хаяг" name="address" required>
              <UInput
                v-model="editState.address"
                placeholder="Дүүрэг, хороо, байр..."
                icon="i-heroicons-map-pin"
                size="md"
                class="w-full"
              />
            </UFormField>
          </div>

          <div class="flex items-center justify-end gap-3 mt-8">
            <UButton
              label="Цуцлах"
              color="neutral"
              variant="ghost"
              @click="isEditOpen = false"
            />
            <UButton
              type="submit"
              label="Шинэчлэх"
              color="primary"
              variant="solid"
              icon="i-heroicons-check"
              :loading="loading"
              :disabled="loading"
            />
          </div>
        </UForm>
      </template>
    </UModal>

    <UModal v-model:open="isDeleteOpen" :ui="{ width: 'max-w-2xl' }">
      <template #body>
        <div class="p-6 text-center">
          <div
            class="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-red-100 dark:bg-red-900 mb-4"
          >
            <UIcon
              name="i-heroicons-exclamation-triangle"
              class="w-6 h-6 text-red-600 dark:text-red-400"
            />
          </div>

          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Байгууллага устгах
          </h3>

          <p class="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Та
            <span class="font-bold text-gray-900 dark:text-white"
              >"{{ deletingCompany?.name }}"</span
            >
            байгууллагыг устгахдаа итгэлтэй байна уу?
          </p>

          <div class="flex items-center justify-center gap-3">
            <UButton
              label="Цуцлах"
              color="neutral"
              variant="ghost"
              size="md"
              class="w-full justify-center"
              @click="isDeleteOpen = false"
            />
            <UButton
              label="Устгах"
              color="error"
              variant="solid"
              icon="i-heroicons-trash"
              size="md"
              class="w-full justify-center"
              @click="confirmDelete"
              :loading="loading"
              :disabled="loading"
            />
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>
