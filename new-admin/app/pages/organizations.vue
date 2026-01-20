<script setup lang="ts">
import { z } from 'zod'

const router = useRouter()
const toast = useToast()
const loading = ref(false)

// 1. COMPOSABLE ДУУДАХ
// Энэ функц л датаг хадгална
const { addCompany } = useCompanies()

// 2. VALIDATION SCHEMA
const schema = z.object({
  name: z.string().min(2, 'Байгууллагын нэр дор хаяж 2 үсэгтэй байна'),
  email: z.string().email('Имэйл хаяг буруу байна'),
  phone: z.string().min(8, 'Утасны дугаар дор хаяж 8 оронтой байна'),
  address: z.string().min(5, 'Хаяг тодорхой бичнэ үү'),
})

type Schema = z.output<typeof schema>

// 2. FORM STATE
const state = ref<Schema>({
  name: '',
  email: '',
  phone: '',
  address: '',
})

// 3. SUBMIT HANDLER (ЗАССАН ХЭСЭГ)
const onSubmit = async (event: FormSubmitEvent<Schema>) => {
  // Nuxt UI Form-оос ирж буй өгөгдөл event.data дотор байдаг
  const data = event.data
  loading.value = true

  try {
    // API дуудлага дуурайлгах (хэрэглэгчид хүлээх мэдрэмж өгөх)
    await new Promise((resolve) => setTimeout(resolve, 800))

    // === ГОЛ ӨӨРЧЛӨЛТ: Global State руу хадгалах ===
    addCompany({
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
    })
    // ===============================================

    toast.add({
      title: 'Амжилттай',
      description: `"${data.name}" байгууллага бүртгэгдлээ.`,
      color: 'success',
      icon: 'i-heroicons-check-circle',
    })

    // Амжилттай болсны дараа формыг цэвэрлэх
    state.value = {
      name: '',
      email: '',
      phone: '',
      address: '',
    }

    // Хэрэв хүсвэл шууд жагсаалт руу буцааж болно:
    // router.back()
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

// Handle cancel action
const handleCancel = () => {
  router.back()
}
</script>

<template>
  <div class="max-w-3xl mx-auto py-8 px-4">
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
          Байгууллага нэмэх
        </h1>
        <p class="text-gray-500 text-sm mt-1">
          Системд шинэ хамтрагч байгууллага бүртгэх
        </p>
      </div>
      <UButton
        icon="i-heroicons-arrow-left"
        variant="ghost"
        color="neutral"
        label="Буцах"
        @click="handleCancel"
      />
    </div>

    <UCard>
      <UForm
        :schema="schema"
        :state="state"
        @submit="onSubmit"
        class="space-y-6"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <UFormField label="Байгууллагын нэр" name="name" required>
            <UInput
              v-model="state.name"
              placeholder="Жишээ: Zero-One"
              icon="i-heroicons-building-office"
              size="md"
            />
          </UFormField>

          <UFormField label="Имэйл хаяг" name="email" required>
            <UInput
              v-model="state.email"
              type="email"
              placeholder="contact@company.mn"
              icon="i-heroicons-envelope"
              size="md"
            />
          </UFormField>

          <UFormField label="Утасны дугаар" name="phone" required>
            <UInput
              v-model="state.phone"
              type="tel"
              placeholder="7711-xxxx"
              icon="i-heroicons-phone"
              size="md"
            />
          </UFormField>

          <UFormField label="Хаяг" name="address" required>
            <UInput
              v-model="state.address"
              placeholder="Дүүрэг, хороо, байр..."
              icon="i-heroicons-map-pin"
              size="md"
            />
          </UFormField>
        </div>

        <div
          class="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800"
        >
          <UButton
            type="submit"
            label="Бүртгэх"
            color="primary"
            variant="solid"
            icon="i-heroicons-check"
            :loading="loading"
            :disabled="loading"
            size="md"
          />
        </div>
      </UForm>
    </UCard>
  </div>
</template>
