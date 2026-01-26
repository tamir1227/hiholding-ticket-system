<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { z } from 'zod'

// --- 1. Interfaces & Data ---
interface Department {
  id: number
  label: string
}

interface Company {
  id: number
  label: string
  departments: Department[]
}

// Priority-ийн төрлийг тодорхойлох
interface Priority {
  id: number
  label: string
  value: string
  icon: string
  chip: {
    color: 'error' | 'warning' | 'primary' | 'success' | 'info' | 'neutral'
  }
}

const currentUser = {
  name: 'Болд-Эрдэнэ',
  email: 'boldoo@company.mn',
  avatar: 'https://avatars.githubusercontent.com/u/739984?v=4',
}

const companies: Company[] = [
  {
    id: 1,
    label: 'HiCargo',
    departments: [
      { id: 101, label: 'Мэдээлэл харилцааны алба' },
      { id: 102, label: 'Хүний нөөц' },
      { id: 103, label: 'Санхүү' },
    ],
  },
  {
    id: 2,
    label: 'HiBox',
    departments: [
      { id: 201, label: 'Мэдээлэл харилцааны алба' },
      { id: 202, label: 'Хүний нөөц' },
    ],
  },
]

// Өнгөнүүдийг зөв тохируулав (rose -> error, orange -> warning)
const priorities: Priority[] = [
  {
    id: 1,
    label: 'Маш яаралтай',
    value: 'high',
    icon: 'i-lucide-alert-circle',
    chip: { color: 'error' },
  },
  {
    id: 2,
    label: 'Яаралтай',
    value: 'medium',
    icon: 'i-lucide-alert-triangle',
    chip: { color: 'warning' },
  },
  {
    id: 3,
    label: 'Энгийн',
    value: 'low',
    icon: 'i-lucide-info',
    chip: { color: 'primary' },
  },
]

// --- 2. State & Validation ---
const fileInputRef = ref<HTMLInputElement | null>(null) // Type зассан
const toast = useToast()
const loading = ref(false)
const router = useRouter()

// z.custom ашигласан нь SelectMenu-д хамгийн тохиромжтой
const schema = z.object({
  company: z.custom<Company>((val) => val?.id, 'Компани сонгоно уу'),
  department: z.custom<Department>((val) => val?.id, 'Хэлтэс сонгоно уу'),
  priority: z.custom<Priority>((val) => val?.id, 'Төрөл сонгоно уу'),
  subject: z.string().min(3, 'Гарчиг оруулна уу'),
  message: z.string().min(10, 'Тайлбар багадаа 10 тэмдэгт'),
})

// State-ийн төрлийг тодорхой болгов
const state = ref({
  company: undefined as Company | undefined,
  department: undefined as Department | undefined,
  priority: undefined as Priority | undefined,
  subject: '',
  message: '',
})

// --- 3. Logic ---
const availableDepartments = computed(() => {
  return state.value.company?.departments || []
})

watch(
  () => state.value.company,
  () => {
    state.value.department = undefined
  },
)

const onCancel = () => router.back()

const onSubmit = async () => {
  loading.value = true
  try {
    // console.log дээр зөв харагдахын тулд
    console.log('Сонгогдсон өгөгдөл:', {
      ...state.value,
      fileName: fileInputRef.value?.value, // Файлын замыг шалгах
    })

    await new Promise((r) => setTimeout(r, 1000))
    toast.add({
      title: 'Амжилттай',
      description: 'Хүсэлт бүртгэгдлээ',
      color: 'success',
    })
    router.back()
  } catch (e) {
    toast.add({ title: 'Алдаа гарлаа', color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="w-full px-4 sm:px-6 lg:px-8 py-8">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Шинэ хүсэлт үүсгэх</h1>
      <p class="text-gray-500 text-sm mt-1">
        Системтэй холбоотой асуудал болон санал хүсэлтээ илгээнэ үү.
      </p>
    </div>

    <UForm :state="state" :schema="schema" @submit="onSubmit">
      <UCard class="overflow-hidden ring-1 ring-gray-200 shadow-sm">
        <div
          class="bg-gray-50/50 border-b border-gray-100 p-4 flex items-center justify-between"
        >
          <div class="flex items-center gap-3">
            <UAvatar
              :alt="currentUser.name"
              :src="currentUser.avatar"
              size="sm"
              class="bg-primary-100 text-primary-700 ring-2 ring-white"
            />
            <div class="flex flex-col">
              <span class="font-bold text-gray-900 text-sm">{{
                currentUser.name
              }}</span>
              <span class="text-gray-500 text-xs">{{ currentUser.email }}</span>
            </div>
          </div>
        </div>

        <div class="p-6 space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <UFormField label="Компани" name="company" required>
              <USelectMenu
                v-model="state.company"
                :items="companies"
                placeholder="Компани сонгох..."
                icon="i-lucide-building-2"
                class="w-full"
                searchable
                option-attribute="label"
              />
            </UFormField>

            <UFormField label="Хэлтэс" name="department" required>
              <USelectMenu
                v-model="state.department"
                :items="availableDepartments"
                :disabled="!state.company"
                :placeholder="
                  state.company
                    ? 'Хэлтэс сонгох...'
                    : 'Эхлээд компани сонгоно уу'
                "
                icon="i-lucide-users"
                class="w-full"
                option-attribute="label"
              />
            </UFormField>

            <UFormField label="Хүсэлтийн төрөл" name="priority" required>
              <USelectMenu
                v-model="state.priority"
                :items="priorities"
                placeholder="Төрөл сонгох..."
                class="w-full"
                icon="i-lucide-flag"
              >
                <template #item="{ item }">
                  <UIcon :name="item.icon" class="w-4 h-4 text-gray-400 mr-2" />
                  <span>{{ item.label }}</span>
                </template>
              </USelectMenu>
            </UFormField>
          </div>

          <UDivider />

          <div class="grid grid-cols-1 gap-6">
            <UFormField label="Хүсэлтийн гарчиг" name="subject" required>
              <UInput
                v-model="state.subject"
                size="lg"
                placeholder="Жишээ: Интернэт холболт тасарлаа..."
                icon="i-lucide-heading"
                class="w-full"
              />
            </UFormField>

            <UFormField label="Тайлбар" name="message" required>
              <UTextarea
                v-model="state.message"
                :rows="8"
                placeholder="Асуудлаа дэлгэрэнгүй бичнэ үү..."
                class="w-full font-mono text-sm"
              />
              <template #help>
                <div class="flex items-center gap-1 text-gray-500 text-xs mt-2">
                  <UIcon name="i-lucide-info" class="w-3 h-3" />
                  <span>Зураг болон файл хавсаргах боломжтой.</span>
                </div>
              </template>
            </UFormField>
          </div>

          <div class="pt-2 border-t border-dashed border-gray-200 mt-4">
            <label class="text-sm font-medium text-gray-700 mb-2 block"
              >Хавсралт файл</label
            >
            <input
              ref="fileInputRef"
              type="file"
              class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
            />
          </div>
        </div>

        <template #footer>
          <div class="flex items-center justify-end gap-3 p-4 bg-gray-50/50">
            <UButton color="neutral" variant="ghost" @click="onCancel"
              >Болих</UButton
            >
            <UButton
              type="submit"
              color="primary"
              variant="solid"
              icon="i-lucide-send"
              :loading="loading"
              class="px-8"
              >Илгээх</UButton
            >
          </div>
        </template>
      </UCard>
    </UForm>
  </div>
</template>
