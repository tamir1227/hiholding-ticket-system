<script setup lang="ts">
import type { FormSubmitEvent } from '#ui/types'
import { z } from 'zod'

definePageMeta({
  layout: 'empty',
})

const toast = useToast()
// const router = useRouter() // navigateTo ашиглах тул router заавал шаардлагагүй ч байлгаж болно
const loading = ref(false)
const showPassword = ref(false)

// 1. Нэвтэрсэн хэрэглэгчийн мэдээллийг хадгалах Cookie
const userCookie = useCookie('user-data', {
  maxAge: 60 * 60 * 24, // 24 цаг хадгална
})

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

// 2. ҮНДСЭН НЭВТРЭХ ЛОГИК
async function onSubmit(event: FormSubmitEvent<Schema>) {
  loading.value = true

  try {
    // Backend API (Port 5001) руу хүсэлт илгээх
    const response: any = await $fetch('http://localhost:5001/api/login', {
      method: 'POST',
      body: {
        username: event.data.phone, // Backend 'username' гэж хүлээж авч байгаа бол
        password: event.data.password,
      },
    })

    // Амжилттай болсон эсэхийг шалгах
    if (response.success) {
      const user = response.user

      // Cookie-д мэдээллээ хадгалах
      userCookie.value = user

      toast.add({ title: 'Амжилттай нэвтэрлээ', color: 'success' })

      // 3. ROLE (ЭРХ)-ийг шалгаж чиглүүлэх
      if (user.role === 'ADMIN') {
        // Хэрэв ADMIN бол -> Админ самбар руу
        await navigateTo('/')
      } else {
        // Хэрэв USER бол -> Энгийн нүүр хуудас руу
        await navigateTo('/')
      }
    } else {
      throw new Error(response.message || 'Нэвтрэхэд алдаа гарлаа')
    }
  } catch (error: any) {
    console.error(error)

    // Алдааны мессеж харуулах
    const errorMessage =
      error.data?.message || error.message || 'Сервертэй холбогдож чадсангүй.'

    toast.add({
      title: 'Алдаа',
      description: errorMessage,
      color: 'error', // 'error' биш 'red' гэж бичвэл NuxtUI дээр найдвартай улаан гарна
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex justify-center items-center min-h-[80vh] py-10">
    <div class="flex items-center justify-center p-8 w-full">
      <div class="w-full max-w-md space-y-8">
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
            size="lg"
            class="w-full py-4"
          >
            <UInput
              v-model="state.phone"
              leading-icon="i-heroicons-phone"
              placeholder="9911****"
              autofocus
              class="w-full py-4"
            />
          </UFormGroup>

          <UFormGroup label="Нууц үг" name="password" size="lg" class="w-full">
            <UInput
              v-model="state.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="w-full"
              :trailing-icon="
                showPassword ? 'i-heroicons-eye-slash' : 'i-heroicons-eye'
              "
              :ui="{ trailingIcon: 'cursor-pointer' }"
              @click:trailing="showPassword = !showPassword"
            />
          </UFormGroup>

          <div class="flex items-center justify-between text-sm py-3.5">
            <UCheckbox label="Намайг сана" name="remember" />
            <a href="#" class="text-primary font-medium hover:underline">
              Нууц үг мартсан?
            </a>
          </div>

          <UButton
            type="submit"
            block
            size="lg"
            :loading="loading"
            class="w-full"
          >
            Нэвтрэх
          </UButton>
        </UForm>
      </div>
    </div>
  </div>
</template>
