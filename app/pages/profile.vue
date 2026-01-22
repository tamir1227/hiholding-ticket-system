<script setup lang="ts">
import type { FormSubmitEvent } from '#ui/types'
import { z } from 'zod'

// 1. GLOBAL STATE ДУУДАХ
// (Хэрэв танд composables/useUserProfile.ts байхгүй бол өмнөх алхмыг хараарай)
const user = useUserProfile()

const loading = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

// 2. FORM STATE ҮҮСГЭХ
// User-ийн одоогийн мэдээллийг хуулж авна.
// Ингэснээр бичиж байх үед Sidebar шууд өөрчлөгдөхгүй, харин Forms доторх Preview өөрчлөгдөнө.
const state = reactive({
  name: user.value.name,
  jobTitle: user.value.jobTitle,
  email: user.value.email,
  phone: user.value.phone,
  avatar: user.value.avatar, // Зургийг мөн энд авна
})

// Баталгаажуулалт
const schema = z.object({
  name: z.string().min(1, 'Нэр оруулах шаардлагатай'),
  jobTitle: z.string().optional(),
  email: z.string().email('Имэйл хаяг буруу байна'),
  phone: z.string(),
})

type Schema = z.output<typeof schema>

// Зураг сонгох цонх нээх
const openFilePicker = () => {
  fileInput.value?.click()
}

// Зураг сонгогдох үед
const onFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files && input.files[0]) {
    const file = input.files[0]
    // Зөвхөн PREVIEW хэсэгт харуулах түр зураг
    state.avatar = URL.createObjectURL(file)
  }
}

// ХАДГАЛАХ ТОВЧ ДАРАХ ҮЕД
async function onSubmit(event: FormSubmitEvent<Schema>) {
  loading.value = true
  try {
    // API дуудлага хийх (дуурайлгах)
    await new Promise((resolve) => setTimeout(resolve, 800))

    // 3. GLOBAL STATE РУУ ХАДГАЛАХ (Энэ үед л Sidebar болон бусад газар өөрчлөгдөнө)
    user.value.name = event.data.name
    user.value.email = event.data.email
    user.value.jobTitle = event.data.jobTitle || ''
    user.value.avatar = state.avatar // Шинэ зургийг хадгална

    // Амжилттай болсон мэдэгдэл
    alert('Мэдээлэл амжилттай шинэчлэгдлээ!')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="max-w-5xl mx-auto py-10 px-4">
    <input
      ref="fileInput"
      type="file"
      class="hidden"
      accept="image/*"
      @change="onFileChange"
    />

    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
        Хувийн мэдээлэл
      </h1>
      <p class="text-gray-500 dark:text-gray-400 mt-1">
        Таны профайл зураг болон ажлын мэдээлэл
      </p>
    </div>

    <UCard
      :ui="{
        root: 'ring-1 ring-gray-200 dark:ring-gray-800',
        body: 'p-0',
      }"
    >
      <div
        class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-gray-800"
      >
        <div
          class="lg:col-span-4 p-8 flex flex-col items-center justify-center text-center bg-gray-50/50 dark:bg-gray-900/50"
        >
          <div class="relative group mb-6">
            <UAvatar
              :src="state.avatar"
              :alt="state.name"
              size="3xl"
              imgClass="object-cover ring-4 ring-white dark:ring-gray-800 shadow-lg"
            />
            <UButton
              icon="i-heroicons-camera"
              size="xs"
              color="neutral"
              variant="solid"
              class="absolute bottom-0 right-0 rounded-full cursor-pointer"
              @click="openFilePicker"
            />
          </div>

          <h3 class="text-xl font-bold text-gray-900 dark:text-white">
            {{ state.name }}
          </h3>

          <span
            class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700 dark:bg-primary-900/50 dark:text-primary-400 mt-2"
          >
            {{ state.jobTitle || 'Албан тушаалгүй' }}
          </span>

          <div class="mt-6 w-full max-w-xs">
            <UButton
              block
              label="Зураг солих"
              variant="outline"
              color="secondary"
              icon="i-heroicons-photo"
              @click="openFilePicker"
            />
          </div>
        </div>

        <div class="lg:col-span-8 p-8 bg-white dark:bg-gray-900">
          <div class="mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white">
              Үндсэн мэдээлэл
            </h4>
          </div>

          <UForm
            :schema="schema"
            :state="state"
            class="space-y-6"
            @submit="onSubmit"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <UFormGroup label="Нэр" name="name" required>
                <UInput
                  v-model="state.name"
                  icon="i-heroicons-user"
                  size="lg"
                />
              </UFormGroup>

              <UFormGroup label="Албан тушаал" name="jobTitle">
                <UInput
                  v-model="state.jobTitle"
                  icon="i-heroicons-briefcase"
                  placeholder="Жишээ: Менежер"
                  size="lg"
                />
              </UFormGroup>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <UFormGroup label="Утасны дугаар" name="phone">
                <UInput
                  v-model="state.phone"
                  icon="i-heroicons-phone"
                  disabled
                  size="lg"
                  :ui="{
                    base: 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400',
                  }"
                />
              </UFormGroup>

              <UFormGroup label="И-мэйл хаяг" name="email" required>
                <UInput
                  v-model="state.email"
                  icon="i-heroicons-envelope"
                  placeholder="mail@example.com"
                  size="lg"
                />
              </UFormGroup>
            </div>

            <div
              class="pt-6 mt-4 flex items-center justify-end gap-3 border-t border-gray-100 dark:border-gray-800"
            >
              <UButton
                label="Буцах"
                variant="ghost"
                color="secondary"
                size="md"
                to="/"
              />
              <UButton
                type="submit"
                label="Өөрчлөлтийг хадгалах"
                icon="i-heroicons-check"
                :loading="loading"
                color="primary"
                size="md"
              />
            </div>
          </UForm>
        </div>
      </div>
    </UCard>
  </div>
</template>
