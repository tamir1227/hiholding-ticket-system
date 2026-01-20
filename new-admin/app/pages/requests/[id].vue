<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// 1. TYPES
type RequestStatus = 'Pending' | 'Approved' | 'Rejected'

interface RequestInfo {
  id: number
  user: string
  email: string
  type: string
  date: string
  status: RequestStatus
  Company: string
}

interface TicketMessage {
  id: number
  author: string
  role: string
  initials: string
  text: string
  footer?: string
  time: string
  isSupport: boolean
  file?: {
    name: string
    url: string
    type: 'image' | 'file'
    size?: string
  }
}

// 2. ROUTING & DATA
const route = useRoute()
const router = useRouter()
const currentId = Number(route.params.id) || 101

const requestDatabase = ref<RequestInfo[]>([
  {
    id: 101,
    user: 'Бат-Эрдэнэ',
    email: 'bat@test.mn',
    type: 'Бүртгэл баталгаажуулах',
    date: '2024-03-15 10:30',
    status: 'Pending',
    Company: 'HiCargo',
  },
  {
    id: 102,
    user: 'Сарангэрэл',
    email: 'saraa@test.mn',
    type: 'Нууц үг сэргээх',
    date: '2024-03-14 15:45',
    status: 'Approved',
    Company: 'HiBox',
  },
])

// 3. MODAL STATES
const isApproveModalOpen = ref(false)
const isRejectModalOpen = ref(false)

// 4. COMPUTED & LOGIC
const currentRequest = computed(() => {
  return requestDatabase.value.find((r) => r.id === currentId)
})

const cardUiConfig = {
  body: { padding: 'p-0' },
  header: { padding: 'p-4 sm:p-6' },
  footer: { padding: 'p-4 sm:p-6 bg-white dark:bg-gray-900' },
} as any

const messages = ref<TicketMessage[]>([
  {
    id: 1,
    author: 'Admin Support',
    role: 'Support Team',
    initials: 'AD',
    text: `Сайн байна уу? Таны хүсэлтийг хүлээж авлаа.`,
    footer: 'Хүндэтгэсэн, Support Team',
    time: '2024-03-15 10:30',
    isSupport: true,
  },
])

if (currentRequest.value) {
  messages.value.push({
    id: 2,
    author: currentRequest.value.user,
    role: 'User',
    initials: currentRequest.value.user.substring(0, 2).toUpperCase(),
    text: 'Сайн байна уу. Би материалаа хавсаргалаа.',
    time: '2024-03-15 10:35',
    isSupport: false,
    file: {
      name: 'burtgel_material.pdf',
      url: '#',
      type: 'file',
      size: '2.4 MB',
    },
  })
}

// Helpers
const getStatusColor = (status: string) => {
  switch (status) {
    case 'Approved':
      return 'success'
    case 'Rejected':
      return 'error'
    case 'Pending':
      return 'warning'
    default:
      return 'neutral'
  }
}

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'Approved':
      return 'Зөвшөөрсөн'
    case 'Rejected':
      return 'Цуцалсан'
    case 'Pending':
      return 'Хүлээгдэж буй'
    default:
      return status
  }
}

// Reply Form
const replyText = ref('')
const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)

const triggerFileUpload = () => fileInput.value?.click()

const handleFileSelect = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files && input.files[0]) {
    selectedFile.value = input.files[0]
  }
}

const sendReply = () => {
  if (!replyText.value.trim() && !selectedFile.value) return

  const newMessage: TicketMessage = {
    id: Date.now(),
    author: 'Admin Support',
    role: 'Support Team',
    initials: 'AD',
    text: replyText.value,
    time: new Date().toLocaleString(),
    isSupport: true,
    footer: 'Хүндэтгэсэн, Support Team',
  }

  if (selectedFile.value) {
    const isImage = selectedFile.value.type.startsWith('image/')
    newMessage.file = {
      name: selectedFile.value.name,
      url: isImage ? URL.createObjectURL(selectedFile.value) : '#',
      type: isImage ? 'image' : 'file',
      size: (selectedFile.value.size / 1024).toFixed(1) + ' KB',
    }
  }

  messages.value.push(newMessage)
  replyText.value = ''
  selectedFile.value = null
  if (fileInput.value) fileInput.value.value = ''
}

// Modal Actions
const handleApprove = () => {
  if (currentRequest.value) {
    currentRequest.value.status = 'Approved'

    // Add system message
    messages.value.push({
      id: Date.now(),
      author: 'Admin Support',
      role: 'Support Team',
      initials: 'AD',
      text: 'Таны хүсэлтийг зөвшөөрлөө. Баярлалаа!',
      time: new Date().toLocaleString(),
      isSupport: true,
      footer: 'Хүндэтгэсэн, Support Team',
    })
  }
  isApproveModalOpen.value = false
}

const handleReject = () => {
  if (currentRequest.value) {
    currentRequest.value.status = 'Rejected'

    // Add system message
    messages.value.push({
      id: Date.now(),
      author: 'Admin Support',
      role: 'Support Team',
      initials: 'AD',
      text: 'Уучлаарай, таны хүсэлтийг цуцалсан.',
      time: new Date().toLocaleString(),
      isSupport: true,
      footer: 'Хүндэтгэсэн, Support Team',
    })
  }
  isRejectModalOpen.value = false
}
</script>

<template>
  <div class="w-full p-4 sm:p-6 space-y-6">
    <div class="flex items-center gap-2 text-sm text-gray-500 mb-2">
      <UButton
        icon="i-heroicons-arrow-left"
        variant="ghost"
        color="info"
        size="xs"
        label="Жагсаалт руу буцах"
        @click="router.back()"
      />
    </div>

    <UCard v-if="currentRequest" :ui="cardUiConfig">
      <template #header>
        <div
          class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div class="flex items-start gap-4">
            <div>
              <div class="flex items-center gap-3">
                <h1 class="text-xl font-bold text-gray-900 dark:text-white">
                  Ticket #{{ currentRequest.id }}
                </h1>
                <UBadge
                  :color="getStatusColor(currentRequest.status)"
                  variant="subtle"
                  size="md"
                >
                  {{ getStatusLabel(currentRequest.status) }}
                </UBadge>
              </div>
              <div class="flex items-center gap-2 mt-1 text-sm text-gray-500">
                <UIcon name="i-heroicons-user" class="w-4 h-4" />
                <span>{{ currentRequest.user }}</span>
                <span class="text-gray-300 mx-1">|</span>
                <UIcon name="i-heroicons-envelope" class="w-4 h-4" />
                <span>{{ currentRequest.email }}</span>
                <UIcon name="i-heroicons-company" class="w-4 h-4" />
                <span> {{ currentRequest.Company }}</span>
              </div>
            </div>
          </div>

          <div class="flex gap-2">
            <UButton
              v-if="currentRequest.status === 'Pending'"
              color="success"
              variant="soft"
              size="sm"
              icon="i-heroicons-check"
              @click="isApproveModalOpen = true"
              >Зөвшөөрөх</UButton
            >
            <UButton
              v-if="currentRequest.status === 'Pending'"
              color="error"
              variant="soft"
              size="sm"
              icon="i-heroicons-x-mark"
              @click="isRejectModalOpen = true"
              >Цуцлах</UButton
            >
          </div>
        </div>
      </template>

      <div
        class="p-6 sm:p-8 space-y-8 bg-gray-50/50 dark:bg-gray-950/50 min-height: 400px max-height: 600px; overflow-y-auto"
      >
        <div
          v-for="item in messages"
          :key="item.id"
          :class="[
            'flex gap-4 sm:gap-6',
            item.isSupport ? 'flex-row-reverse' : 'flex-row',
          ]"
        >
          <UAvatar
            :alt="item.initials"
            size="md"
            :class="[
              'mt-1 shadow-sm',
              item.isSupport
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-600 border border-gray-200',
            ]"
            :ui="{ root: 'bg-transparent' }"
          />
          <div
            :class="[
              'flex flex-col max-w-[85%] sm:max-w-[75%]',
              item.isSupport ? 'items-end' : 'items-start',
            ]"
          >
            <div class="flex items-center gap-2 mb-1 px-1">
              <span class="text-xs text-gray-500">{{ item.time }}</span>
              <span class="text-sm font-bold text-gray-900 dark:text-white">{{
                item.author
              }}</span>
            </div>

            <div
              :class="[
                'rounded-2xl p-4 text-sm leading-relaxed shadow-sm',
                item.isSupport
                  ? 'bg-primary-600 text-white rounded-tr-none'
                  : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100',
              ]"
            >
              <p class="whitespace-pre-wrap">{{ item.text }}</p>

              <div
                v-if="item.file"
                class="mt-3 pt-3 border-t border-white/20 dark:border-gray-600/50"
                :class="!item.isSupport ? 'border-gray-200' : ''"
              >
                <div v-if="item.file.type === 'image'">
                  <img
                    :src="item.file.url"
                    alt="Attachment"
                    class="max-w-full rounded-lg mb-1 border border-black/10"
                  />
                </div>
                <div
                  v-else
                  class="flex items-center gap-3 p-2 rounded-lg"
                  :class="
                    item.isSupport
                      ? 'bg-black/10'
                      : 'bg-gray-100 dark:bg-gray-700'
                  "
                >
                  <UIcon
                    name="i-heroicons-document-text"
                    class="w-5 h-5 opacity-70"
                  />
                  <div class="flex flex-col overflow-hidden">
                    <span class="font-medium truncate text-xs">{{
                      item.file.name
                    }}</span>
                    <span class="text-[10px] opacity-70">{{
                      item.file.size
                    }}</span>
                  </div>
                </div>
              </div>

              <p
                v-if="item.footer"
                class="mt-2 text-[10px] opacity-70 font-medium"
              >
                {{ item.footer }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="space-y-4">
          <div
            v-if="selectedFile"
            class="flex items-center justify-between p-2 bg-primary-50 text-primary-700 rounded-lg border border-primary-100 text-sm"
          >
            <div class="flex items-center gap-2">
              <UIcon name="i-heroicons-paper-clip" />
              <span class="font-medium truncate max-w-xs">{{
                selectedFile.name
              }}</span>
            </div>
            <UButton
              icon="i-heroicons-x-mark"
              size="xs"
              color="error"
              variant="ghost"
              @click="selectedFile = null"
            />
          </div>

          <div class="flex gap-4">
            <UButton
              icon="i-heroicons-paper-clip"
              color="secondary"
              variant="ghost"
              size="md"
              class="self-end mb-1"
              @click="triggerFileUpload"
            />
            <input
              ref="fileInput"
              type="file"
              class="hidden"
              @change="handleFileSelect"
            />

            <UTextarea
              v-model="replyText"
              placeholder="Хариу бичих..."
              :rows="1"
              variant="outline"
              class="flex-1"
              autoresize
              :ui="{ root: 'w-full' }"
              @keydown.enter.exact.prevent="sendReply"
            />

            <UButton
              icon="i-heroicons-paper-airplane"
              color="primary"
              variant="solid"
              size="md"
              class="self-end mb-1"
              :disabled="!replyText.trim() && !selectedFile"
              @click="sendReply"
            />
          </div>
        </div>
      </template>
    </UCard>

    <div v-else class="text-center p-10 text-gray-500">Хүсэлт олдсонгүй.</div>

    <UModal v-model:open="isApproveModalOpen" title="Хүсэлт зөвшөөрөх">
      <template #body>
        <div class="p-6 text-center">
          <UIcon
            name="i-heroicons-check-circle"
            class="w-12 h-12 text-green-500 mx-auto mb-4"
          />
          <p class="text-gray-700 dark:text-gray-300">
            Та <strong>{{ currentRequest?.user }}</strong
            >-ийн хүсэлтийг зөвшөөрөхдөө итгэлтэй байна уу?
          </p>
        </div>
      </template>

      <template #footer>
        <div class="flex w-full justify-center gap-3">
          <UButton
            color="neutral"
            variant="ghost"
            label="Буцах"
            @click="isApproveModalOpen = false"
          />
          <UButton
            color="success"
            icon="i-heroicons-check"
            label="Зөвшөөрөх"
            @click="handleApprove"
          />
        </div>
      </template>
    </UModal>

    <UModal v-model:open="isRejectModalOpen" title="Хүсэлт цуцлах">
      <template #body>
        <div class="p-6 text-center">
          <UIcon
            name="i-heroicons-exclamation-triangle"
            class="w-12 h-12 text-red-500 mx-auto mb-4"
          />
          <p class="text-gray-700 dark:text-gray-300">
            Та <strong>{{ currentRequest?.user }}</strong
            >-ийн хүсэлтийг цуцлахдаа итгэлтэй байна уу?
          </p>
        </div>
      </template>

      <template #footer>
        <div class="flex w-full justify-center gap-3">
          <UButton
            color="neutral"
            variant="ghost"
            label="Буцах"
            @click="isRejectModalOpen = false"
          />
          <UButton
            color="error"
            icon="i-heroicons-x-mark"
            label="Цуцлах"
            @click="handleReject"
          />
        </div>
      </template>
    </UModal>
  </div>
</template>
