<script setup lang="ts">
const route = useRoute();
import type { SelectMenuItem } from "@nuxt/ui"; // <-- Энд 'import' гэж зөв бичнэ

definePageMeta({
  // <-- Энд 'definePageMeta' гэж зөв бичнэ
  layout: "default",
});
// Define priority levels with icons/colors for better UX
const priorities: SelectMenuItem[] = [
  {
    label: "Маш яаралтай",
    value: "high",
    icon: "i-lucide-alert-triangle",
    color: "red",
  },
  {
    label: "Яаралтай",
    value: "medium",
    icon: "i-lucide-clock",
    color: "orange",
  },
  { label: "Дундаж", value: "low", icon: "i-lucide-info", color: "blue" },
];

const state = reactive({
  fullName: "",
  email: "",
  subject: "",
  message: "",
  priority: "Яаралтай",
});
//Хажуугийн цэсний өгөгдлийг энд авчирна (Хуудас бүрд харагдах тул)
const onSubmit = () => {
  console.log("Form Submitted:", state);
};
</script>

<template>
  <div class="min-h-screen bg-gray-50/50 py-10">
    <div class="mb-8">
      <nav class="flex items-center space-x-2 text-sm text-gray-500 mb-2">
        <ULink to="/" class="hover:text-blue-600 transition">Үндсэн</ULink>
        <UIcon name="i-lucide-chevron-right" class="w-4 h-4" />
        <span class="text-gray-900 font-medium">Тусламжийн төв</span>
      </nav>
      <h1 class="text-3xl font-bold text-gray-900 tracking-tight">
        Тусламжийн хүсэлт илгээх
      </h1>
    </div>

    <main class="lg:col-span-9">
      <UCard>
        <UForm :state="state" @submit="onSubmit" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UFormField label="Таны нэр" name="fullName" required>
              <UInput
                v-model="state.fullName"
                icon="i-lucide-user"
                placeholder="Жишээ: Бат-Эрдэнэ"
                class="w-[300px]"
              />
            </UFormField>

            <UFormField label="И-мэйл хаяг" name="email" required>
              <UInput
                v-model="state.email"
                icon="i-lucide-mail"
                placeholder="example@domain.com"
                class="w-[300px]"
              />
            </UFormField>
          </div>

          <UFormField label="Яаралтай түвшин" name="priority">
            <USelectMenu
              v-model="state.priority"
              value-key="id"
              :items="priorities"
              class="w-48"
            />
          </UFormField>

          <UFormField label="Хүсэлтийн гарчиг" name="subject" required>
            <UInput
              v-model="state.subject"
              placeholder="Товч бөгөөд тодорхой гарчиг"
              class="w-[300px]"
            />
          </UFormField>

          <UFormField label="Дэлгэрэнгүй тайлбар" name="message">
            <UTextarea
              v-model="state.message"
              :rows="6"
              placeholder="Танд тулгарсан асуудлыг дэлгэрэнгүй бичнэ үү..."
              class="w-[300px]"
            />
          </UFormField>

          <div
            class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100"
          >
            <UButton variant="ghost" size="lg"> Болих </UButton>
            <UButton type="submit" size="lg" icon="i-lucide-send" class="px-8">
              Илгээх
            </UButton>
          </div>
        </UForm>
      </UCard>
    </main>
  </div>
</template>
