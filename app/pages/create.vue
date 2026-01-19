<script setup lang="ts">
import type { SelectMenuItem } from "@nuxt/ui";
import { ref } from "vue";
import { z } from "zod";

// --- Өмнөх script хэсэг хэвээрээ ---
interface PriorityOption {
  label: string;
  value: string;
  icon: string;
  chip: { color: string };
}
const fileInputRef = ref<any>(null);

const companies = ref<SelectMenuItem[]>([
  { label: "HiCargo LLC", id: 1, value: "hicargo" },
  { label: "HiBox System", id: 2, value: "hibox" },
  { label: "Zero-One Tech", value: "Zero-One", id: 3 },
]);

const priorities: any[] = [
  {
    id: 1,
    label: "Маш яаралтай",
    value: "high",
    icon: "i-lucide-alert-circle",
    chip: { color: "rose" },
  },
  {
    id: 2,
    label: "Яаралтай",
    value: "medium",
    icon: "i-lucide-alert-triangle",
    chip: { color: "orange" },
  },
  {
    id: 3,
    label: "Энгийн",
    value: "low",
    icon: "i-lucide-info",
    chip: { color: "blue" },
  },
];

const config = useRuntimeConfig();

const schema = z.object({
  target_company: z.any().refine((val) => val && val.id, "Компани сонгоно уу"),
  priority: z.any().refine((val) => val && val.id, "Төрөл сонгоно уу"),
  subject: z.string().min(3, "Гарчиг оруулна уу"),
  message: z.string().min(10, "Тайлбар багадаа 10 тэмдэгт"),
});

const state = ref({
  fullName: "Батаа",
  email: "asd@gmail.com",
  subject: "",
  message: "",
  target_company: undefined,
  priority: undefined,
});

const toast = useToast();
const loading = ref(false);

const onCancel = () => {
  useRouter().clearRoutes();
};

const onSubmit = async () => {
  loading.value = true;
  try {
    console.log(state.value);
    await new Promise((r) => setTimeout(r, 1000));
    toast.add({
      title: "Амжилттай",
      description: "Хүсэлт бүртгэгдлээ",
      color: "success",
      icon: "i-lucide-check-circle",
    });
  } catch (e) {
    toast.add({ title: "Алдаа гарлаа", color: "error" });
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="w-full px-4 sm:px-6 lg:px-8 py-8">
    <div
      class="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Шинэ хүсэлт үүсгэх</h1>
        <p class="text-gray-500 text-sm mt-1">
          Системтэй холбоотой асуудал болон санал хүсэлтээ илгээнэ үү.
        </p>
      </div>
    </div>

    <UForm :state="state" :schema="schema" @submit="onSubmit">
      <UCard class="overflow-hidden ring-1 ring-gray-200 shadow-sm">
        <div
          class="bg-gray-50/50 border-b border-gray-100 p-4 flex items-center justify-between text-sm"
        >
          <div class="flex items-center gap-3">
            <UAvatar
              alt="Батаа"
              size="xs"
              class="bg-primary-100 text-primary-700"
            />
            <div class="flex flex-col">
              <span class="font-medium text-gray-900">Батаа (Илгээгч)</span>
              <span class="text-gray-500 text-xs">asd@gmail.com</span>
            </div>
          </div>
          <UBadge
            label="Ticket #New"
            variant="subtle"
            color="secondary"
            size="xs"
          />
        </div>

        <div class="p-6 space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <UFormField
              label="Байгууллага"
              name="target_company"
              required
              class="lg:col-span-1"
            >
              <USelectMenu
                v-model="state.target_company"
                :items="companies"
                placeholder="Байгууллага сонгох..."
                class="w-full"
                icon="i-lucide-building-2"
              />
            </UFormField>

            <UFormField
              label="Хүсэлтийн төрөл"
              name="priority"
              required
              class="lg:col-span-1"
            >
              <USelectMenu
                v-model="state.priority"
                :items="priorities"
                placeholder="Төрөл сонгох..."
                class="w-full"
                icon="i-lucide-alert-circle"
              >
                <template #option="{ item }">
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
                :rows="12"
                placeholder="Асуудлаа дэлгэрэнгүй бичнэ үү..."
                class="w-full font-mono text-sm"
              />
              <template #help>
                <div class="flex items-center justify-between mt-2">
                  <div class="flex items-center gap-1 text-gray-500 text-xs">
                    <UIcon name="i-lucide-info" class="w-3 h-3" />
                    <span
                      >Зураг болон файл хавсаргах боломжтой (Drag & Drop).</span
                    >
                  </div>
                </div>
              </template>
            </UFormField>
          </div>

          <div class="pt-2 border-t border-dashed border-gray-200 mt-4">
            <label class="text-sm font-medium text-gray-700 mb-2 block"
              >Хавсралт файл</label
            >
            <UInput
              ref="fileInputRef"
              type="file"
              icon="i-lucide-paperclip"
              variant="outline"
              size="sm"
              class="w-full sm:w-1/3"
            />
          </div>
        </div>

        <template #footer>
          <div class="flex items-center justify-end gap-3 p-4 bg-gray-50/50">
            <UButton color="neutral" variant="ghost" @click="onCancel">
              Болих
            </UButton>
            <UButton
              type="submit"
              color="primary"
              variant="solid"
              icon="i-lucide-send"
              :loading="loading"
              class="px-8"
            >
              Илгээх
            </UButton>
          </div>
        </template>
      </UCard>
    </UForm>
  </div>
</template>
