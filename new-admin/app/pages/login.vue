<script setup lang="ts">
import type { FormSubmitEvent } from '#ui/types'
import { z } from 'zod'

definePageMeta({
  layout: 'empty',
})

const toast = useToast()
const loading = ref(false)
const showPassword = ref(false)

const schema = z.object({
  phone: z
    .string()
    .min(8, 'Утасны дугаар дор хаяж 8 оронтой байх ёстой')
    .regex(/^\d+$/, 'Зөвхөн тоо оруулна уу'),
  password: z.string().min(1, 'Нууц үгээ оруулна уу'),
})

type Schema = z.output<typeof schema>

const state = reactive({
  phone: '',
  password: '',
})

// Assuming you have a login composable or function
// If not, you can remove this line and handle login directly in onSubmit
// const { login } = useAuth()

async function onSubmit(event: FormSubmitEvent<Schema>) {
  loading.value = true
  try {
    // Check credentials
    if (event.data.phone !== '86614686' || event.data.password !== '12345678') {
      toast.add({
        title: 'Алдаа гарлаа',
        description: 'Утасны дугаар эсвэл нууц үг буруу байна',
        color: 'error',
      })
      return
    }

    // Simulate API call or perform actual login
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // If you have a login function, call it here
    // await login({ name: 'Бүртгэл', phone: event.data.phone, role: 'admin' })

    toast.add({
      title: 'Амжилттай нэвтэрлээ',
      description: 'Та амжилттай нэвтэрлээ',
      color: 'success',
    })

    await navigateTo('/', { replace: true })
  } catch (error) {
    toast.add({
      title: 'Алдаа гарлаа',
      description:
        error instanceof Error ? error.message : 'Нэвтрэх үед алдаа гарлаа',
      color: 'error',
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex justify-center items-center min-h-[80vh] py-10">
    <div class="flex items-center justify-center p-8 w-full">
      <div class="w-full max-w-md space-y-10">
        <div class="text-center">
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
            Админ нэвтрэх
          </h1>
          <p class="text-gray-500 mt-2">
            Системд нэвтрэхийн тулд мэдээллээ оруулна уу
          </p>
        </div>

        <UForm
          :schema="schema"
          :state="state"
          class="space-y-6"
          @submit="onSubmit"
        >
          <UFormGroup
            label="Утасны дугаар"
            name="phone"
            size="xl"
            class="w-full"
          >
            <UInput
              v-model="state.phone"
              leading-icon="i-heroicons-phone"
              placeholder="9911****"
              autofocus
              size="xl"
              class="w-full"
            />
          </UFormGroup>

          <UFormGroup label="Нууц үг" name="password" size="xl" class="w-full">
            <UInput
              v-model="state.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              size="xl"
              class="w-full"
              :trailing-icon="
                showPassword ? 'i-heroicons-eye-slash' : 'i-heroicons-eye'
              "
              :ui="{ trailingIcon: 'cursor-pointer' }"
              @click:trailing="showPassword = !showPassword"
            />
          </UFormGroup>

          <div class="flex items-center justify-between text-sm py-2">
            <UCheckbox label="Намайг сана" name="remember" />
            <a href="#" class="text-primary font-medium hover:underline">
              Нууц үг мартсан?
            </a>
          </div>

          <UButton
            type="submit"
            block
            size="xl"
            :loading="loading"
            class="w-full font-bold"
          >
            Нэвтрэх
          </UButton>
        </UForm>
      </div>
    </div>
  </div>
</template>
