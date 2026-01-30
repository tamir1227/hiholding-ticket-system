<script setup lang="ts">
import type { Row } from '@nuxt/ui'
import { z } from 'zod'

const router = useRouter()
const toast = useToast()
const loading = ref(false)
const isOpen = ref(false)
const isEditOpen = ref(false)
const isDeleteOpen = ref(false)
const isDeptOpen = ref(false)

type Company = {
  id?: number | string
  name: string
  email: string
  phone: string
  address: string
  department: Department[]
}

type Department = {
  id: string | number
  name: string
}

// useCompanies-аас бүх шаардлагатай функцүүдийг авах
const { companies } = useCompanies()

const editingCompany = ref<Company | null>(null)
const deletingCompany = ref<Company | null>(null)
const selectedCompany = ref<Company | null>(null)

// НЭМЭГДСЭН: Хэлтэс засах болон устгах states
const editingDepartment = ref<Department | null>(null)
const deletingDepartment = ref<Department | null>(null)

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

const schema = z.object({
  name: z.string().min(2, 'Байгууллагын нэр дор хаяж 2 үсэгтэй байна'),
  email: z.string().email('Имэйл хаяг буруу байна'),
  phone: z.string().min(8, 'Утасны дугаар дор хаяж 8 оронтой байна'),
  address: z.string().min(5, 'Хаяг тодорхой бичнэ үү'),
})

type Schema = z.output<typeof schema>

const deptSchema = z.object({
  name: z.string().min(2, 'Хэлтсийн нэр дор хаяж 2 үсэгтэй байна'),
})

type DeptSchema = z.output<typeof deptSchema>

const state = ref<Schema>({
  name: '',
  email: '',
  phone: '',
  address: '',
})

const editState = ref<Schema>({
  name: '',
  email: '',
  phone: '',
  address: '',
})

const deptState = ref<DeptSchema>({
  name: '',
})

// НЭМЭГДСЭН: Хэлтэс засах state
const editDeptState = ref<DeptSchema>({
  name: '',
})

const onSubmit = async (event: FormSubmitEvent<Schema>) => {
  const data = event.data
  loading.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 800))

    const newCompany: Company = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
      department: [],
    }

    companies.value = [...companies.value, newCompany]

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
      (c) =>
        c.id === editingCompany.value!.id ||
        c.name === editingCompany.value!.name,
    )

    if (index !== -1) {
      companies.value = companies.value.map((c, i) =>
        i === index
          ? {
              ...c,
              name: data.name,
              email: data.email,
              phone: data.phone,
              address: data.address,
            }
          : c,
      )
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

const openDeleteModal = (company: Company) => {
  deletingCompany.value = company
  isDeleteOpen.value = true
}

const confirmDelete = async () => {
  if (!deletingCompany.value) return
  loading.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    companies.value = companies.value.filter(
      (c) =>
        c.id !== deletingCompany.value!.id &&
        c.name !== deletingCompany.value!.name,
    )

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

const openAddDept = (company: Company) => {
  selectedCompany.value = company
  deptState.value = { name: '' }
  isDeptOpen.value = true
}

const onDeptSubmit = async (event: FormSubmitEvent<DeptSchema>) => {
  if (!selectedCompany.value) return
  const data = event.data
  loading.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const companyIndex = companies.value.findIndex(
      (c) =>
        c.id === selectedCompany.value!.id ||
        c.name === selectedCompany.value!.name,
    )

    if (companyIndex !== -1) {
      const newDept: Department = {
        id: Date.now(),
        name: data.name,
      }

      // Reactivity-г идэвхжүүлэхийн тулд шинэ массив үүсгэх
      companies.value = companies.value.map((company, i) => {
        if (i === companyIndex) {
          return {
            ...company,
            department: [...(company.department || []), newDept],
          }
        }
        return company
      })

      toast.add({
        title: 'Амжилттай',
        description: `"${data.name}" хэлтэс "${selectedCompany.value.name}" байгууллагад нэмэгдлээ.`,
        color: 'success',
        icon: 'i-heroicons-check-circle',
      })

      isDeptOpen.value = false
      deptState.value = { name: '' }
      selectedCompany.value = null
    }
  } catch (error) {
    console.error('Error adding department:', error)
    toast.add({
      title: 'Алдаа гарлаа',
      description: 'Хэлтэс нэмэхэд алдаа гарлаа.',
      color: 'error',
      icon: 'i-heroicons-exclamation-circle',
    })
  } finally {
    loading.value = false
  }
}

// НЭМЭГДСЭН: Хэлтэс засах функц
const openEditDepartment = (dept: Department) => {
  editingDepartment.value = { ...dept }
  editDeptState.value = {
    name: dept.name,
  }
}

const updateDept = async () => {
  if (!editingCompany.value || !editingDepartment.value) return
  loading.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const companyIndex = companies.value.findIndex(
      (c) =>
        c.id === editingCompany.value!.id ||
        c.name === editingCompany.value!.name,
    )

    if (companyIndex !== -1) {
      companies.value = companies.value.map((company, i) => {
        if (i === companyIndex) {
          return {
            ...company,
            department: company.department.map((dept) =>
              dept.id === editingDepartment.value!.id
                ? { ...dept, name: editDeptState.value.name }
                : dept,
            ),
          }
        }
        return company
      })

      toast.add({
        title: 'Амжилттай',
        description: `Хэлтсийн мэдээлэл шинэчлэгдлээ.`,
        color: 'success',
        icon: 'i-heroicons-check-circle',
      })

      editingDepartment.value = null
      editDeptState.value = { name: '' }
    }
  } catch (error) {
    console.error('Error updating department:', error)
    toast.add({
      title: 'Алдаа гарлаа',
      description: 'Хэлтэс шинэчлэхэд алдаа гарлаа.',
      color: 'error',
      icon: 'i-heroicons-exclamation-circle',
    })
  } finally {
    loading.value = false
  }
}

// НЭМЭГДСЭН: Хэлтэс устгах функц
const confirmDeleteDepartment = async (dept: Department) => {
  if (!editingCompany.value) return

  deletingDepartment.value = dept
  loading.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const companyIndex = companies.value.findIndex(
      (c) =>
        c.id === editingCompany.value!.id ||
        c.name === editingCompany.value!.name,
    )

    if (companyIndex !== -1) {
      companies.value = companies.value.map((company, i) => {
        if (i === companyIndex) {
          return {
            ...company,
            department: company.department.filter((d) => d.id !== dept.id),
          }
        }
        return company
      })

      toast.add({
        title: 'Амжилттай',
        description: `"${dept.name}" хэлтэс устгагдлаа.`,
        color: 'success',
        icon: 'i-heroicons-check-circle',
      })

      deletingDepartment.value = null
    }
  } catch (error) {
    console.error('Error deleting department:', error)
    toast.add({
      title: 'Алдаа гарлаа',
      description: 'Хэлтэс устгахад алдаа гарлаа.',
      color: 'error',
      icon: 'i-heroicons-exclamation-circle',
    })
  } finally {
    loading.value = false
  }
}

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
            Байгууллагууд ({{ companies?.length || 0 }})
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
          v-if="!companies || companies.length === 0"
          class="p-8 text-center text-gray-500"
        >
          <UIcon
            name="i-heroicons-clipboard-document-list"
            class="w-10 h-10 mx-auto mb-2 opacity-50"
          />
          <p>Одоогоор бүртгэлтэй байгууллага байхгүй байна.</p>
        </div>

        <UTable v-else :data="companies" :columns="columns">
          <template #name-cell="{ row }">
            <div>
              <div class="font-medium">{{ row.original.name }}</div>
              <div
                v-if="row.original.department?.length"
                class="text-xs text-gray-500 mt-1"
              >
                {{ row.original.department.length }} хэлтэс
              </div>
            </div>
          </template>

          <template #actions-cell="{ row }">
            <div class="flex items-center justify-end gap-2">
              <UTooltip text="Хэлтэс нэмэх">
                <UButton
                  icon="i-heroicons-plus"
                  color="primary"
                  variant="ghost"
                  size="xs"
                  @click="openAddDept(row.original)"
                />
              </UTooltip>

              <UDropdownMenu :items="dropdownItems(row)">
                <UButton
                  icon="i-heroicons-ellipsis-horizontal-20-solid"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                />
              </UDropdownMenu>
            </div>
          </template>
        </UTable>
      </UCard>
    </div>

    <!-- Байгууллага нэмэх Modal -->
    <UModal
      v-model:open="isOpen"
      title="Шинэ байгууллага бүртгэх"
      description="Системд шинэ байгууллага нэмэх"
      :ui="{ width: 'w-full sm:max-w-lg' }"
    >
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

    <!-- Байгууллага засах Modal - НЭМЭГДСЭН: Хэлтсүүдийн жагсаалт -->
    <UModal
      v-model:open="isEditOpen"
      title="Байгууллага засах"
      description="Байгууллагын мэдээллийг шинэчлэх"
      :ui="{ width: 'w-full sm:max-w-2xl' }"
    >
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
        <div class="p-6 space-y-6">
          <!-- Байгууллагын үндсэн мэдээлэл -->
          <UForm :schema="schema" :state="editState" @submit="onEditSubmit">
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

          <!-- НЭМЭГДСЭН: Хэлтсүүдийн жагсаалт -->
          <div
            v-if="editingCompany?.department?.length"
            class="border-t border-gray-200 dark:border-gray-700 pt-6"
          >
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-sm font-semibold text-gray-900 dark:text-white">
                Хэлтсүүд ({{ editingCompany.department.length }})
              </h4>
            </div>

            <div class="space-y-2">
              <div
                v-for="dept in editingCompany.department"
                :key="dept.id"
                class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <!-- Хэлтэс засаж байгаа эсэх -->
                <div
                  v-if="editingDepartment?.id === dept.id"
                  class="flex-1 flex items-center gap-2"
                >
                  <UInput
                    v-model="editDeptState.name"
                    placeholder="Хэлтсийн нэр"
                    size="sm"
                    class="flex-1"
                  />
                  <UButton
                    icon="i-heroicons-check"
                    color="primary"
                    size="xs"
                    @click="updateDept"
                    :loading="loading"
                  />
                  <UButton
                    icon="i-heroicons-x-mark"
                    color="neutral"
                    variant="ghost"
                    size="xs"
                    @click="editingDepartment = null"
                  />
                </div>

                <!-- Хэлтсийн нэр харуулах -->
                <div v-else class="flex items-center justify-between flex-1">
                  <div class="flex items-center gap-2">
                    <UIcon
                      name="i-heroicons-squares-2x2"
                      class="w-4 h-4 text-gray-500"
                    />
                    <span class="text-sm text-gray-900 dark:text-white">
                      {{ dept.name }}
                    </span>
                  </div>

                  <div class="flex items-center gap-1">
                    <UButton
                      icon="i-heroicons-pencil-square"
                      color="neutral"
                      variant="ghost"
                      size="xs"
                      @click="openEditDepartment(dept)"
                    />
                    <UButton
                      icon="i-heroicons-trash"
                      color="error"
                      variant="ghost"
                      size="xs"
                      @click="confirmDeleteDepartment(dept)"
                      :loading="loading && deletingDepartment?.id === dept.id"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Хэлтэс байхгүй үед -->
          <div
            v-else-if="editingCompany"
            class="border-t border-gray-200 dark:border-gray-700 pt-6"
          >
            <div class="text-center text-gray-500 py-4">
              <UIcon
                name="i-heroicons-squares-2x2"
                class="w-8 h-8 mx-auto mb-2 opacity-50"
              />
              <p class="text-sm">Одоогоор хэлтэс бүртгэлгүй байна.</p>
            </div>
          </div>
        </div>
      </template>
    </UModal>

    <!-- Байгууллага устгах Modal -->
    <UModal
      v-model:open="isDeleteOpen"
      title="Байгууллага устгах"
      description="Энэ үйлдлийг буцаах боломжгүй"
      :ui="{ width: 'max-w-2xl' }"
    >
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

    <!-- Хэлтэс нэмэх Modal -->
    <UModal
      v-model:open="isDeptOpen"
      title="Хэлтэс нэмэх"
      :description="`${selectedCompany?.name} байгууллагад хэлтэс нэмэх`"
      :ui="{ width: 'w-full sm:max-w-lg' }"
    >
      <template #header>
        <div
          class="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700"
        >
          <h3
            class="text-base font-semibold leading-6 text-gray-900 dark:text-white"
          >
            Хэлтэс нэмэх - {{ selectedCompany?.name }}
          </h3>
          <UButton
            color="info"
            variant="ghost"
            icon="i-heroicons-x-mark-20-solid"
            class="-my-1"
            @click="isDeptOpen = false"
          />
        </div>
      </template>

      <template #body>
        <UForm
          :schema="deptSchema"
          :state="deptState"
          @submit="onDeptSubmit"
          class="p-6"
        >
          <div class="grid grid-cols-1 gap-5">
            <UFormField label="Хэлтсийн нэр" name="name" required>
              <UInput
                v-model="deptState.name"
                placeholder="Жишээ: Борлуулалтын хэлтэс"
                icon="i-heroicons-squares-2x2"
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
              @click="isDeptOpen = false"
            />
            <UButton
              type="submit"
              label="Нэмэх"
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
  </div>
</template>
