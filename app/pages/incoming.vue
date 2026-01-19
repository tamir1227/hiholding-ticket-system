<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// 1. DATA INTERFACE (Priority-г хассан)
interface IncomingTicket {
  id: number;
  cdate: string;
  subject: string;
  sender: string; // Илгээгчийн нэр
  department: string; // Алба нэгж
  status: "OPEN" | "PENDING" | "CLOSED";
}

// 2. COLUMNS DEFINITION (TanStack Table загвараар)
// 'key' биш 'accessorKey' ашиглана
const columns: TableColumn<IncomingTicket>[] = [
  { accessorKey: "id", header: "#" },
  { accessorKey: "subject", header: "Гарчиг" },
  { accessorKey: "sender", header: "Илгээгч" },
  { accessorKey: "cdate", header: "Огноо" },
  { accessorKey: "status", header: "Төлөв" },
];

// 3. MOCK DATA (Туршилтын өгөгдөл)
// Backend байхгүй үед шууд харагдах өгөгдөл
const incomingRequests = ref<IncomingTicket[]>([
  {
    id: 101,
    subject: "Принтер цаас татахгүй байна",
    sender: "Болд (HR)",
    department: "Хүний нөөц",
    cdate: "2024-03-21T09:15:00",
    status: "OPEN",
  },
  {
    id: 102,
    subject: "Дотоод сүлжээнд холбогдох",
    sender: "Сараа (Санхүү)",
    department: "Санхүү",
    cdate: "2024-03-21T10:30:00",
    status: "PENDING",
  },
  {
    id: 103,
    subject: "Компьютер асахгүй байна",
    sender: "Төмөр (Борлуулалт)",
    department: "Борлуулалт",
    cdate: "2024-03-20T16:45:00",
    status: "CLOSED",
  },
]);

// 4. SEARCH & STATE
const globalFilter = ref("");
const loading = ref(false);

// 5. ACTIONS
// row нь TanStack Table-ийн Row объект тул row.original гэж хандана
function onRowSelect(e: Event, row: any) {
  router.push(`/requests/${row.original.id}`);
}
</script>

<template>
  <div class="p-8 space-y-6 bg-white min-h-screen">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="text-[32px] font-bold text-[#333]">Ирсэн хүсэлтүүд</h1>
        <p class="text-gray-500 mt-1">
          Бусад ажилтнаас ирсэн тусламжийн хүсэлтүүд
        </p>
      </div>

      <UInput
        v-model="globalFilter"
        placeholder="Хайх..."
        icon="i-lucide-search"
        class="w-64"
      />
    </div>

    <div class="border rounded-lg overflow-hidden border-gray-200">
      <UTable
        :data="incomingRequests"
        :columns="columns"
        :loading="loading"
        class="w-full bg-white"
        :ui="{
          th: 'bg-[#1a73e8] text-white font-semibold',
          td: 'py-3',
          tr: 'cursor-pointer hover:bg-gray-50',
        }"
        @select="onRowSelect"
      >
        <template #subject-cell="{ row }">
          <div class="flex flex-col">
            <span class="font-medium text-gray-900">
              {{ row.getValue("subject") }}
            </span>
            <span class="text-xs text-gray-400">
              Ticket #{{ row.getValue("id") }}
            </span>
          </div>
        </template>

        <template #sender-cell="{ row }">
          <div class="flex flex-col">
            <span class="text-gray-900 font-medium">{{
              row.original.sender
            }}</span>
            <span class="text-xs text-gray-500">{{
              row.original.department
            }}</span>
          </div>
        </template>

        <template #cdate-cell="{ row }">
          <span class="text-gray-600 text-sm">
            {{ new Date(row.getValue("cdate")).toLocaleDateString("mn-MN") }}
          </span>
        </template>

        <template #status-cell="{ row }">
          <UBadge
            size="xs"
            :color="
              row.getValue('status') === 'OPEN'
                ? 'green'
                : row.getValue('status') === 'PENDING'
                ? 'orange'
                : 'gray'
            "
            variant="subtle"
            class="capitalize"
          >
            {{
              row.getValue("status") === "OPEN"
                ? "Нээлттэй"
                : row.getValue("status") === "PENDING"
                ? "Хүлээгдэж буй"
                : "Хаагдсан"
            }}
          </UBadge>
        </template>

        <template #empty-state>
          <div class="p-8 text-center text-gray-500">
            Ирсэн хүсэлт олдсонгүй
          </div>
        </template>
      </UTable>
    </div>
  </div>
</template>
