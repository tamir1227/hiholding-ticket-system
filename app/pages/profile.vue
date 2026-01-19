<script setup lang="ts">
import { z } from "zod";

definePageMeta({
  middleware: "auth",
});

const { user } = useAuth();
const toast = useToast();
const fileInput = ref<HTMLInputElement | null>(null);

// 1. SCHEMA UPDATE: Албан тушаал (position) нэмсэн
const schema = z.object({
  name: z.string().min(2, "Нэр дор хаяж 2 үсэгтэй байх ёстой"),
  position: z.string().optional(), // Заавал биш байж болно, эсвэл .min(2) гэж болно
  email: z
    .string()
    .email("И-мэйл хаяг буруу байна")
    .optional()
    .or(z.literal("")),
  phone: z.string().min(8, "Утасны дугаар буруу"),
});

// 2. STATE UPDATE: Албан тушаалын анхны утга
const state = reactive({
  name: user.value?.name || "",
  position: user.value?.position || "", // Database-ээс ирсэн утга эсвэл хоосон
  email: user.value?.email || "",
  phone: user.value?.phone || "",
  avatar: user.value?.avatar || null,
});

const avatarPreview = ref(state.avatar);

const triggerFileInput = () => {
  fileInput.value?.click();
};

const onFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      avatarPreview.value = e.target?.result as string;
    };
    reader.readAsDataURL(file);
    toast.add({
      title: "Зураг сонгогдлоо",
      description: "Хадгалах товчийг дарж баталгаажуулна уу.",
      color: "info",
    });
  }
};

const onSubmit = async () => {
  try {
    // API дуудахдаа state.position-ийг хамт явуулна
    console.log("Submitting:", { ...state, avatar: avatarPreview.value });

    toast.add({
      title: "Амжилттай",
      description: "Мэдээлэл хадгалагдлаа",
      color: "success",
    });
  } catch (error) {
    toast.add({ title: "Алдаа", description: "Алдаа гарлаа", color: "error" });
  }
};
</script>

<template>
  <div class="max-w-5xl mx-auto py-10 px-4 sm:px-6">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
        Хувийн мэдээлэл
      </h1>
      <p class="mt-2 text-gray-500 dark:text-gray-400">
        Таны профайл зураг болон ажлын мэдээлэл
      </p>
    </div>

    <UCard
      :ui="{
        background: 'bg-white dark:bg-gray-900',
        ring: 'ring-1 ring-gray-200 dark:ring-gray-800',
        body: { padding: 'p-0 sm:p-0' },
      }"
      class="overflow-hidden"
    >
      <UForm
        :schema="schema"
        :state="state"
        @submit="onSubmit"
        class="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-gray-800"
      >
        <div
          class="md:col-span-4 p-8 flex flex-col items-center justify-center bg-gray-50/50 dark:bg-gray-900/50"
        >
          <div class="relative group">
            <UAvatar
              :src="avatarPreview"
              :alt="state.name"
              size="3xl"
              class="w-32 h-32 text-2xl bg-primary-100 text-primary-600 ring-4 ring-white dark:ring-gray-800 shadow-lg"
              :ui="{ rounded: 'rounded-full' }"
            />
            <div
              class="absolute bottom-0 right-0 bg-white dark:bg-gray-800 rounded-full p-1.5 shadow-md border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              @click="triggerFileInput"
            >
              <UIcon
                name="i-heroicons-camera"
                class="w-5 h-5 text-gray-600 dark:text-gray-300"
              />
            </div>
          </div>

          <div class="mt-4 text-center">
            <h3 class="font-bold text-lg text-gray-900 dark:text-white">
              {{ state.name }}
            </h3>
            <p
              class="text-sm font-medium text-primary-600 dark:text-primary-400 mt-1"
            >
              {{ state.position || "Албан тушаалгүй" }}
            </p>
            <p class="text-xs text-gray-500">{{ user?.role || "Хэрэглэгч" }}</p>
          </div>

          <div class="mt-6 w-full px-4">
            <UButton
              block
              color="white"
              variant="solid"
              label="Зураг солих"
              icon="i-heroicons-photo"
              @click="triggerFileInput"
            />
            <input
              type="file"
              ref="fileInput"
              class="hidden"
              accept="image/*"
              @change="onFileChange"
            />
          </div>
        </div>

        <div class="md:col-span-8 p-8">
          <div class="mb-6">
            <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-1">
              Үндсэн мэдээлэл
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Системд бүртгэлтэй мэдээллээ шинэчлэх
            </p>
          </div>

          <div class="space-y-6 max-w-lg">
            <div class="grid grid-cols-1 gap-6">
              <UFormField label="Нэр" name="name" required>
                <UInput
                  v-model="state.name"
                  icon="i-heroicons-user"
                  placeholder="Таны бүтэн нэр"
                />
              </UFormField>

              <UFormField label="Албан тушаал" name="position">
                <UInput
                  v-model="state.position"
                  icon="i-heroicons-briefcase"
                  placeholder="Жишээ: Ахлах менежер"
                />
              </UFormField>
            </div>

            <UDivider class="my-2" />

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <UFormField
                label="Утасны дугаар"
                name="phone"
                help="Өөрчлөх боломжгүй"
              >
                <UInput
                  v-model="state.phone"
                  icon="i-heroicons-phone"
                  disabled
                  color="gray"
                  variant="outline"
                  class="bg-gray-50 dark:bg-gray-800"
                />
              </UFormField>

              <UFormField label="И-мэйл хаяг" name="email">
                <UInput
                  v-model="state.email"
                  icon="i-heroicons-envelope"
                  placeholder="mail@example.com"
                />
              </UFormField>
            </div>

            <div
              class="pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3"
            >
              <UButton
                type="button"
                variant="ghost"
                color="gray"
                @click="navigateTo('/')"
              >
                Буцах
              </UButton>
              <UButton type="submit" color="primary" icon="i-heroicons-check">
                Өөрчлөлтийг хадгалах
              </UButton>
            </div>
          </div>
        </div>
      </UForm>
    </UCard>
  </div>
</template>
