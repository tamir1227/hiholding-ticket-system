<script setup lang="ts">
import { z } from "zod";
import type { FormSubmitEvent } from "#ui/types";

const user = useUserProfile();
const loading = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);

const state = reactive({
  name: user.value.name,
  jobTitle: user.value.jobTitle,
  email: user.value.email,
  phone: user.value.phone,
  avatar: user.value.avatar,
});

// 1. SCHEME-ийг сайжруулах (Алдаа гарахгүйн тулд зөөлрүүлэх)
const schema = z.object({
  name: z.string().min(1, "Нэр оруулах шаардлагатай"),
  email: z.string().email("Имэйл хаяг буруу байна"),
  // null эсвэл хоосон мөр байж болно гэж зааж өгөх
  jobTitle: z.string().nullable().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  // Avatar-ийг validation-д оруулахгүй ч schema-д байлгах (алдаа гарахаас сэргийлнэ)
  avatar: z.any().optional(),
});

type Schema = z.output<typeof schema>;

const openFilePicker = () => {
  fileInput.value?.click();
};

const onFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    const file = input.files[0];
    state.avatar = URL.createObjectURL(file);
  }
};

async function onSubmit(event: FormSubmitEvent<Schema>) {
  loading.value = true;
  try {
    await new Promise((resolve) => setTimeout(resolve, 800));

    user.value.name = event.data.name;
    user.value.email = event.data.email;
    // jobTitle null ирвэл хоосон мөр болгох
    user.value.jobTitle = event.data.jobTitle || "";
    user.value.avatar = state.avatar;

    // Хэрэв утасны дугаарыг бас хадгалдаг бол:
    if (event.data.phone) user.value.phone = event.data.phone;

    alert("Мэдээлэл амжилттай шинэчлэгдлээ!");
  } catch (e) {
    console.error("Error saving:", e);
  } finally {
    loading.value = false;
  }
}

// 2. АЛДАА ГАРВАЛ ХАРАХ ФУНКЦ
function onError(event: any) {
  console.log("Validation Errors:", event.errors);
  alert("Мэдээлэл дутуу эсвэл буруу байна! (Console харна уу)");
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
        body: { padding: 'p-0' },
        ring: 'ring-1 ring-gray-200 dark:ring-gray-800',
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
              color="gray"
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
            {{ state.jobTitle || "Албан тушаалгүй" }}
          </span>

          <div class="mt-6 w-full max-w-xs">
            <UButton
              block
              label="Зураг солих"
              variant="outline"
              color="gray"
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
            @error="onError"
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
              <UButton label="Буцах" variant="ghost" color="gray" size="md" />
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
