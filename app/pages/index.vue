<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";

const router = useRouter();
const colorMode = useColorMode();
function toggleTheme() {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
}
// Define TypeScript interface
interface Ticket {
  id: string;
  cdate: string;
  title: string;
  User: {
    name: string;
    email: string;
  } | null;
  status: "OPEN" | "CLOSED";
}

// 1. Define columns using Nuxt UI v4 (TanStack Table API)
const columns: TableColumn<Ticket>[] = [
  { accessorKey: "id", header: "#" },
  { accessorKey: "cdate", header: "Огноо" },
  { accessorKey: "title", header: "Гарчиг" },
  { accessorKey: "User", header: "Үүсгэсэн" },
  { accessorKey: "status", header: "Төлөв" },
];

// 2. Fetch from backend
const { data: tickets, status: fetchStatus } = await useFetch<Ticket[]>(
  "http://localhost:5001/api/ticket",
  {
    transform: (data: any) => data || [],
    lazy: true,
  }
);

// 3. Search and pagination state
const globalFilter = ref("");
const page = ref(1);

// 4. Row click handler
function onRowSelect(e: Event, row: any) {
  router.push(`/requests/${row.original.id}`);
}
</script>

<template>
  <UButton
    icon="i-lucide-moon"
    @click="toggleTheme"
    variant="ghost"
    color="secondary"
  />
  <div class="p-8 space-y-6 bg-white min-h-screen">
    <div class="flex justify-start">
      <UButton
        to="/create"
        label="Тусламжийн хүсэлт нээх"
        icon="i-lucide-plus"
        size="md"
        color="primary"
      />
    </div>

    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <h1 class="text-[32px] text-[#333]">Миний хүсэлтүүд</h1>
      <UInput
        v-model="globalFilter"
        placeholder="Хайх..."
        icon="i-lucide-search"
        class="w-64"
      />
    </div>

    <div class="border rounded-lg overflow-hidden border-gray-200">
      <UTable
        ref="table"
        :data="tickets || []"
        :columns="columns"
        :loading="fetchStatus === 'pending'"
        class="w-full bg-white"
        :ui="{
          th: 'bg-[#1a73e8] text-white font-semibold',
          td: 'py-3',
          tr: 'cursor-pointer hover:bg-gray-50',
        }"
        @select="onRowSelect"
      >
        <!-- FIXED: Changed from #cdate-data to #cdate-cell -->
        <template #cdate-cell="{ row }">
          <span class="text-gray-600 text-sm">
            {{ new Date(row.getValue("cdate")).toLocaleDateString("mn-MN") }}
          </span>
        </template>

        <!-- FIXED: Changed from #User-data to #User-cell -->
        <template #User-cell="{ row }">
          <div v-if="row.original.User" class="flex flex-col">
            <span class="font-medium text-gray-900">
              {{ row.original.User.name }}
            </span>
            <span class="text-xs text-gray-500">
              {{ row.original.User.email }}
            </span>
          </div>
          <span v-else class="text-gray-400 text-sm">Unknown</span>
        </template>

        <!-- FIXED: Changed from #status-data to #status-cell -->
        <template #status-cell="{ row }">
          <UBadge
            size="xs"
            :color="row.getValue('status') === 'OPEN' ? 'success' : 'neutral'"
            variant="subtle"
            class="capitalize"
          >
            {{ row.getValue("status") === "OPEN" ? "Нээлттэй" : "Хаагдсан" }}
          </UBadge>
        </template>
      </UTable>

      <!-- Empty state -->
      <!-- <div
        v-if="tickets.length === 0 && fetchStatus !== 'pending'"
        class="p-8 text-center text-gray-500"
      >
        Илэрц олдсонгүй
      </div> -->
    </div>

    <!-- Pagination -->
    <div class="flex justify-end pt-4">
      <UPagination v-model:page="page" :items-per-pge="10" :total="100" />
    </div>
  </div>
</template>
