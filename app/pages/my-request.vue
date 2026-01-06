<script setup lang="ts">
import TicketListItem from "~/components/TicketListItem.vue";

const items = ref(["маш яаралтай", "дундаж", "яаралтай"]);
const value = ref("");
const state = reactive({ fullName: "" });

const tickets = ref([
  {
    id: 1,
    title: "lorem ipsum dolor sit amet",
    status: "Нээлттэй",
    date: "2024-06-01",
  },
  {
    id: 2,
    title: "lorem ipsum dolor sit amet",
    status: "Нээлттэй",
    date: "2024-06-02",
  },
  {
    id: 3,
    title: "lorem ipsum dolor sit amet",
    status: "Нээлттэй",
    date: "2024-06-03",
  },
  {
    id: 4,
    title: "Нэвтрэх боломжгүй байна",
    status: "Нээлттэй",
    date: "2024-06-04",
  },
]);
</script>
<template>
  <UContainer>
    <Placeholder class="h-32" />
  </UContainer>
  <div class="p-6">
    <!-- test tes d -->
    <!-- ads -->
    <div class="mb-4 flex justify-start">
      <UButton
        label="Тусламжийн хүсэлт нээх"
        icon="i-lucide-plus"
        size="md"
        class="bg-[#1a73e8] hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-md"
      />
    </div>
    <div class="flex flex-row col-2 gap-3">
      <div>
        <div>
          <h3>Таны тусламжийн хүсэлтүүд</h3>
          <div class="border rounded-lg">
            <TicketListItem
              v-for="ticket in tickets"
              :key="ticket.id"
              :ticket="ticket"
            />
          </div>
        </div>

        <div>
          <h3>Тусламж, заавар</h3>
          <div class="flex flex-col">
            <ULink
              v-for="ticket in tickets"
              :to="`/${ticket.id}`"
              :key="ticket.id"
              >{{ ticket.title }}</ULink
            >
          </div>
        </div>
      </div>

      <div>
        <div class="space-y-1">
          <h1 class="text-[32px] font-normal text-[#333333]">
            Тусламжийн хүсэлт нээх
          </h1>
        </div>
        <nav class="flex text-[13px] text-gray-400 space-x-1">
          <span>Үндсэн хуудас</span>
          <span>/</span>
          <span>Хэрэглэгчийн систем</span>
          <span>/</span>
          <span class="text-gray-500">Тусламжийн хүсэлтүүд</span>
          <span>/</span>
          <span class="text-gray-500">Хүсэлт илгээх</span>
        </nav>
        <div class="flex gap-8 items-start mt-6">
          <div class="flex flex-col gap-4">
            <UFormField name="fullName" label="нэр">
              <UInput v-model="state.fullName" />
            </UFormField>
            <UFormField label="Email">
              <UInput placeholder="Enter your email" />
            </UFormField>
            <USelectMenu v-model="value" :items="items" />
          </div>
        </div>
        <div class="flex flex-col gap-4 w-[540px]">
          <UTextarea size="xs" v-model="value" placeholder="Гарчиг" />

          <UTextarea size="xs" :rows="12" :columns="12" placeholder="мессеж" />
          <UButton>илгээх</UButton>
          <UButton color="neutral" variant="outline">болих</UButton>
          <div class="relative w-[540]">
            <UFileUpload :dropzone="true" class="w-[540px] min-h-48" />
            <span class="text-blue-500 cursor-pointer hover:underline">
              <UButton label="+Дахин нэмэх" />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
