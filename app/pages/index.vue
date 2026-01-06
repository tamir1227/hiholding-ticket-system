<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import { h, resolveComponent } from "vue";

const UBadge = resolveComponent("UBadge");
const page = ref(5);

type Payment = {
  Office: string;
  id: string;
  date: string;
  status: "paid" | "failed" | "refunded";
  email: string;
};

const data = ref<Payment[]>([
  {
    Office: "Борлуулалтын алба",
    id: "673149",
    date: "2024-03-11T15:30:00",
    status: "paid",
    email: "james.anderson@example.com",
  },
  {
    Office: "Техникийн тусламжийн алба",
    id: "4599",
    date: "2024-03-11T10:10:00",
    status: "failed",
    email: "mia.white@example.com",
  },
  {
    Office: "Борлуулалтын алба",
    id: "4598",
    date: "2024-03-11T08:50:00",
    status: "refunded",
    email: "william.brown@example.com",
  },
  {
    Office: "Борлуулалтын алба",
    id: "4597",
    date: "2024-03-10T19:45:00",
    status: "paid",
    email: "emma.davis@example.com",
  },
  {
    Office: "Техникийн тусламжийн алба",
    id: "4596",
    date: "2024-03-10T15:55:00",
    status: "paid",
    email: "ethan.harris@example.com",
  },
]);

const columns: TableColumn<Payment>[] = [
  {
    accessorKey: "id",
    header: "#",
    cell: ({ row }) => `#${row.getValue("id")}`,
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      return new Date(row.getValue("date")).toLocaleString("en-US", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const color = {
        paid: "success" as const,
        failed: "error" as const,
        refunded: "neutral" as const,
      }[row.getValue("status") as string];

      return h(UBadge, { class: "capitalize", variant: "subtle", color }, () =>
        row.getValue("status")
      );
    },
  },

  {
    accessorKey: "Office",
    header: () =>
      h("div", { class: "text-left font-bold text-gray-700" }, "Алба / Оффис"),
    cell: ({ row }) => {
      const officeName = row.getValue("Office") as string;
      const isSales = officeName?.includes("Борлуулалт");
      return h(
        "div",
        {
          class: "text-left font-medium py-1 px-2 rounded-md transition-colors",
        },
        officeName
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
  },
];
</script>

<template>
  <div class="p-6">
    <div class="mb-4 flex justify-start">
      <UButton
        to="/my-request"
        label="Тусламжийн хүсэлт нээх"
        icon="i-lucide-plus"
        size="md"
        class="bg-[#1a73e8] hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-md"
      />
    </div>
  </div>
  <div class="p-6">
    <div class="mb-4 flex justify-end">
      <UInput placeholder="Search..." />
    </div>
  </div>
  <div class="space-y-1">
    <h1 class="text-[32px] font-normal text-[#333333]">
      Миний тусламжийн хүсэлтүүд
    </h1>
    <div class="flex gap-4">
      <UButton
        icon="i-lucide-shopping-bag"
        label="Харах"
        variant="ghost"
        class="font-normal text-gray-500 hover:text-gray-900"
      />
      <UFieldGroup>
        <UButton color="neutral" variant="subtle" label="Бүгд" />
        <UButton
          color="neutral"
          variant="outline"
          icon="i-lucide-chevron-down"
        />
      </UFieldGroup>
    </div>

    <nav class="flex text-[13px] text-gray-400 space-x-1">
      <span>Үндсэн хуудас</span>
      <span>/</span>
      <span>Хэрэглэгчийн систем</span>
      <span>/</span>
      <span class="text-gray-500">Тусламжийн хүсэлтүүд</span>
    </nav>
  </div>
  <UTable :data="data" :columns="columns" class="flex-1" />
  <div class="flex gap-4">
    <UButton
      icon="i-lucide-shopping-bag"
      label="Хүснэгтэд"
      variant="ghost"
      class="font-normal text-gray-500 hover:text-gray-900"
    />
    <UFieldGroup>
      <UButton color="neutral" variant="subtle" label="10" />
      <UButton color="neutral" variant="outline" icon="i-lucide-chevron-down" />
    </UFieldGroup>
    <UButton
      icon="i-lucide-shopping-bag"
      label="Мөр харуулах"
      variant="ghost"
      class="font-normal text-gray-500 hover:text-gray-900"
    />
    <UPagination
      v-model:page="page"
      show-edges
      :sibling-count="1"
      :total="100"
    />
  </div>
</template>
