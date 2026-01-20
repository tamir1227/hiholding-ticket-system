<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import { reactive, ref } from "vue";
import { z } from "zod";

definePageMeta({
  layout: "auth",
});

const { login } = useAuth(); // Logout энд хэрэггүй
const toast = useToast();

// Login дээрх Tab-ны нэр (Header-ийн items-тэй хольж болохгүй)
const tabItems = [{ slot: "login", label: "Нэвтрэх" }];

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
    await login({ name: "Бүртгэл", phone: event.data.phone, role: "admin" });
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
  <div class="flex justify-center items-center min-h-[80vh] py-10">
    <UCard class="w-full max-w-md">
      <div class="mb-8 text-center">
        <h1 class="text-2xl font-bold text-gray-900">Тавтай морилно уу</h1>
        <p class="text-gray-500 text-sm mt-2">Системд нэвтрэх үү.</p>
      </div>

      <UTabs :items="tabItems" class="w-full">
        <template #login>
          <UCard class="mt-6">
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
          </UCard>
        </template>
      </UTabs>
    </UCard>
  </div>
</template>
