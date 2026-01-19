<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import { reactive, ref, computed } from "vue"; // computed нэмсэн
import { z } from "zod";

definePageMeta({
  layout: "auth",
});

const { login, logout } = useAuth();
const toast = useToast();
const colorMode = useColorMode(); // Dark mode hook

// Dark mode switch logic
const isDark = computed({
  get() {
    return colorMode.value === "dark";
  },
  set() {
    colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
  },
});

const dropdownItems = [
  [
    {
      label: "Профайл засах",
      icon: "i-lucide-user-cog",
      click: () => console.log("Profile edit"),
    },
  ],
  [
    {
      label: "Системээс гарах",
      icon: "i-lucide-log-out",
      click: logout,
    },
  ],
];

// Tabs-д зориулсан item (Login tab)
const tabItems = [
  {
    slot: "login",
    label: "Нэвтрэх",
  },
];

const rememberMe = ref(false);
const isRegisterModalOpen = ref(false);

const loginSchema = z.object({
  phone: z
    .string()
    .min(1, "Утасны дугаар шаардлагатай")
    .regex(/^[0-9]{8}$/, "Утасны дугаар 8 оронтой байх ёстой"),
  password: z
    .string()
    .min(1, "Нууц үг шаардлагатай")
    .min(6, "Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой"),
});

type LoginForm = z.output<typeof loginSchema>;

const loginData = reactive<LoginForm>({
  phone: "99109210",
  password: "123456",
});

const handleLogin = async (event: FormSubmitEvent<LoginForm>) => {
  try {
    if (event.data.phone !== "99109210" || event.data.password !== "123456") {
      toast.add({
        title: "Алдаа гарлаа",
        description: "Утасны дугаар эсвэл нууц үг буруу байна",
        color: "error",
      });
      return;
    }
    await login({ name: "Admin User", phone: event.data.phone, role: "admin" });
    toast.add({
      title: "Амжилттай",
      description: "Та амжилттай нэвтэрлээ",
      color: "success",
    });

    await navigateTo("/", { replace: true });
  } catch (error: any) {
    toast.add({
      title: "Алдаа гарлаа",
      description: error?.message || "Нэвтрэх үед алдаа гарлаа",
      color: "error",
    });
  }
};
</script>

<template>
  <div
    class="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300"
  >
    <header
      class="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 h-16 flex items-center justify-between px-4 sticky top-0 z-50 transition-colors"
    >
      <div
        class="font-bold text-xl flex items-center gap-2 text-gray-900 dark:text-white"
      >
        Zero One
      </div>

      <div class="flex items-center gap-2">
        <ClientOnly>
          <UButton
            :icon="
              isDark ? 'i-heroicons-moon-20-solid' : 'i-heroicons-sun-20-solid'
            "
            color="gray"
            variant="ghost"
            aria-label="Theme"
            @click="isDark = !isDark"
          />
        </ClientOnly>

        <UDropdown :items="dropdownItems" :popper="{ placement: 'bottom-end' }">
          <UButton
            color="secondary"
            variant="ghost"
            class="text-green-600 font-medium"
          >
            <template #leading>
              <div class="rounded-full border border-green-500 p-0.5">
                <UIcon name="i-lucide-user" class="w-5 h-5 text-green-600" />
              </div>
            </template>
          </UButton>
        </UDropdown>
      </div>
    </header>

    <div class="flex-1 flex justify-center items-center py-10">
      <UCard
        class="w-full max-w-md bg-white dark:bg-gray-900 ring-1 ring-gray-200 dark:ring-gray-800"
      >
        <div class="mb-8 text-center">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
            Тавтай морилно уу
          </h1>
          <p class="text-gray-500 dark:text-gray-400 text-sm mt-2">
            Системд нэвтрэх үү.
          </p>
        </div>

        <UTabs :items="tabItems" class="w-full">
          <template #login>
            <div class="mt-6">
              <UForm
                :state="loginData"
                :schema="loginSchema"
                @submit="handleLogin"
                class="space-y-6"
              >
                <UFormField label="Утасны дугаар" name="phone" required>
                  <UInput
                    v-model="loginData.phone"
                    icon="i-lucide-phone"
                    placeholder="99119911"
                    type="tel"
                    class="dark:text-white"
                  />
                </UFormField>

                <UFormField label="Нууц үг" name="password" required>
                  <UInput
                    v-model="loginData.password"
                    type="password"
                    icon="i-lucide-lock"
                    placeholder="********"
                  />
                </UFormField>

                <div class="flex items-center justify-between">
                  <UCheckbox v-model="rememberMe" label="Намайг сана" />
                </div>

                <UButton block type="submit" color="primary"> Нэвтрэх </UButton>
              </UForm>
            </div>
          </template>
        </UTabs>
      </UCard>
    </div>
  </div>
</template>
