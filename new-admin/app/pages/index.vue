<script setup lang="ts">
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'vue-chartjs'

// Chart.js-ийн шаардлагатай модулиудыг бүртгэх
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

// --- 1. Дээд талын картуудын өгөгдөл ---
const stats = [
  {
    title: 'Хэрэглэгчид',
    count: '1',
    icon: 'i-heroicons-user-solid',
    bgColor: 'bg-blue-500',
    textColor: 'text-blue-500',
  },
  {
    title: 'Нийт хүсэлт',
    count: '1',
    icon: 'i-heroicons-star-solid',
    bgColor: 'bg-green-500',
    textColor: 'text-green-500',
  },
  {
    title: 'Шийдэгдсэн',
    count: '1',
    icon: 'i-heroicons-folder-open-solid',
    bgColor: 'bg-orange-400', // Зурагтай илүү төстэй өнгө
    textColor: 'text-orange-400',
  },
  {
    title: 'Хүлээгдэж буй',
    count: '0',
    icon: 'i-heroicons-exclamation-triangle-solid',
    bgColor: 'bg-red-500',
    textColor: 'text-red-500',
  },
]

// --- 2. Графикийн тохиргоо ---
const chartData = {
  labels: [
    '15:00',
    '19:00',
    '23:00',
    '03:00',
    '07:00',
    '11:00',
    '15:00',
    '19:00',
    '23:00',
    '03:00',
    '07:00',
    '11:00',
  ],
  datasets: [
    {
      label: 'Tickets',
      backgroundColor: 'rgba(74, 222, 128, 0.2)', // Ногоон туяа (fill)
      borderColor: 'rgb(74, 222, 128)', // Ногоон зураас
      pointBackgroundColor: 'rgb(74, 222, 128)',
      borderWidth: 2,
      fill: true, // Зурган дээрх шиг доогуураа дүүргэх
      tension: 0.4, // Муруйлт
      data: [
        50000, 45000, 60000, 75000, 80000, 70000, 50000, 200000, 400000, 650000,
        900000, 1100000,
      ],
    },
    // Жишээ болгож хоёр дахь шугамыг бүдэг цэнхэрээр нэмэв (зураг дээр доор нь бүдэг шугам харагдаж байна)
    {
      label: 'Previous Period',
      borderColor: 'rgba(59, 130, 246, 0.3)',
      borderWidth: 2,
      pointRadius: 0,
      fill: false,
      tension: 0.4,
      data: [
        70000, 60000, 70000, 80000, 85000, 80000, 75000, 70000, 65000, 60000,
        55000, 50000,
      ],
    },
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false, // Зурган дээр legend байхгүй байна
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        // Тоонуудыг 1,000,000 хэлбэрээр харуулах
        callback: function (value: any) {
          return value.toLocaleString()
        },
      },
    },
  },
  elements: {
    point: {
      radius: 3, // Цэгийн хэмжээ
      hoverRadius: 5,
    },
  },
}
</script>

<template>
  <div class="space-y-6 p-4">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="item in stats"
        :key="item.title"
        class="rounded-lg overflow-hidden shadow-sm flex flex-col"
      >
        <div
          :class="[
            'p-6 flex justify-between items-center text-white',
            item.bgColor,
          ]"
        >
          <div>
            <p class="text-5xl font-extrabold">{{ item.count }}</p>
            <p class="text-lg font-medium opacity-90 mt-1">{{ item.title }}</p>
          </div>
          <UIcon :name="item.icon" class="text-6xl opacity-40" />
        </div>

        <div
          class="bg-white dark:bg-gray-800 px-4 py-3 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center"
        >
          <span :class="['text-sm font-medium', item.textColor]">
            View Details
          </span>
          <UIcon
            name="i-heroicons-arrow-right-circle-solid"
            :class="['text-xl', item.textColor]"
          />
        </div>
      </div>
    </div>

    <UCard :ui="{ body: { padding: 'p-0' } }">
      <template #header>
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-chart-bar" class="text-gray-500" />
            <h3 class="font-semibold text-lg text-gray-700 dark:text-gray-200">
              Ticket Statistic
            </h3>
          </div>
          <UDropdown :items="[[{ label: 'Refresh' }, { label: 'Settings' }]]">
            <UButton
              color="white"
              label="Actions"
              trailing-icon="i-heroicons-chevron-down-20-solid"
              size="sm"
            />
          </UDropdown>
        </div>
      </template>

      <div class="p-6 height: 400px;">
        <Line :data="chartData" :options="chartOptions as any" />
      </div>
    </UCard>
  </div>
</template>
