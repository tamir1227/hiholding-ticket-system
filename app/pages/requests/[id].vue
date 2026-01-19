<script setup>
import { ref } from "vue";

const replyMessage = ref("");
const selectedFile = ref(null);
const fileInputRef = ref(null);

// Жишээ өгөгдөл: Өмнө нь илгээсэн файлтай мессеж орууллаа
const comments = ref([
  {
    author: "Bolor-Erdene Hongorzul",
    role: "Support Team",
    date: "2025/06/09 (14:05)",
    message:
      "Өдрийн мэнд, Тантай утсаар холбогдсоны дагуу НӨАТ баримтыг бид удахгүй бүртгэлтэй и-мэйл хаягаар илгээх болно.",
    isSupport: true,
  },
  {
    author: "Delgerdalai Ynjmaa",
    role: "Guest",
    date: "2025/06/09 (14:13)",
    message: "За, баярлалаа. Энэ файлыг шалгаад өгөөрэй.",
    attachment: {
      name: "Screen_Shot_2025.png",
      size: "2.4 MB",
      url: "#",
    },
    isSupport: false,
  },
  {
    author: "Bolor-Erdene Hongorzul",
    role: "Support Team",
    date: "2025/06/09 (14:51)",
    message: "Сайн байна уу? Танд холбоо барих дугаар үлдээнэ үү?",
    isSupport: true,
  },
]);

// Файл сонгох үед ажиллах функц
const handleFileSelect = (event) => {
  const file = event.target.files[0];
  if (file) {
    selectedFile.value = file;
  }
};

// Сонгосон файлыг цуцлах
const removeFile = () => {
  selectedFile.value = null;
  if (fileInputRef.value) {
    fileInputRef.value.value = ""; // Input-ийг цэвэрлэх
  }
};

// Файлыг нээх (Dummy link)
const openFile = (url) => {
  window.open(url, "_blank");
};

const sendReply = () => {
  if (!replyMessage.value && !selectedFile.value) return;

  const newComment = {
    author: "Delgerdalai Ynjmaa",
    role: "Guest",
    date: new Date().toLocaleString(),
    message: replyMessage.value,
    isSupport: false,
  };

  // Хэрэв файл хавсаргасан бол attachment объектийг нэмнэ
  if (selectedFile.value) {
    // Жишээ: Бодит төсөл дээр энд файлыг сервер лүү upload хийнэ
    // Энд зүгээр л харуулахын тулд fake URL үүсгэж байна
    newComment.attachment = {
      name: selectedFile.value.name,
      size: (selectedFile.value.size / 1024).toFixed(1) + " KB",
      url: URL.createObjectURL(selectedFile.value),
    };
  }

  comments.value.push(newComment);

  // Reset хийх
  replyMessage.value = "";
  removeFile();
};
</script>

<template>
  <div class="w-full p-4">
    <div class="mb-6 flex items-center justify-between">
      <h2 class="text-xl font-bold text-gray-900">Ticket #673149 - ebarimt</h2>
      <UBadge color="primary" variant="subtle">Нээлттэй</UBadge>
    </div>

    <UCard>
      <div class="space-y-8 p-4 max-h-[500px] overflow-y-auto">
        <div
          v-for="(comment, index) in comments"
          :key="index"
          class="flex flex-col gap-2"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <UAvatar
                :alt="comment.author"
                :class="
                  comment.isSupport
                    ? 'bg-primary-100 text-primary-600'
                    : 'bg-gray-100'
                "
                size="sm"
              />
              <div>
                <h3 class="font-semibold text-gray-700 text-sm">
                  {{ comment.author }}
                </h3>
                <p class="text-xs text-gray-500">
                  {{ comment.role }}
                </p>
              </div>
            </div>
            <span class="text-xs text-gray-400">{{ comment.date }}</span>
          </div>

          <div
            class="ml-10 p-4 rounded-lg text-sm text-gray-800 border"
            :class="
              comment.isSupport
                ? 'bg-blue-50/50 border-blue-100'
                : 'bg-gray-50 border-gray-200'
            "
          >
            <p v-if="comment.message">{{ comment.message }}</p>

            <div
              v-if="comment.attachment"
              class="mt-3 flex items-center gap-3 p-3 bg-white rounded border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
              @click="openFile(comment.attachment.url)"
            >
              <div class="p-2 bg-gray-100 rounded-lg">
                <UIcon
                  name="i-heroicons-document-text"
                  class="w-5 h-5 text-gray-500"
                />
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-medium text-gray-900 truncate">
                  {{ comment.attachment.name }}
                </p>
                <p class="text-xs text-gray-500">
                  {{ comment.attachment.size }}
                </p>
              </div>
              <UIcon
                name="i-heroicons-arrow-down-tray"
                class="w-4 h-4 text-gray-400"
              />
            </div>

            <div
              v-if="comment.isSupport"
              class="mt-4 pt-3 border-t border-blue-200/50"
            >
              <p class="text-xs text-gray-500">Хүндэтгэсэн, Support Team</p>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="space-y-3">
          <div v-if="selectedFile" class="flex items-center gap-2">
            <UBadge
              color="gray"
              variant="solid"
              class="pl-2 pr-1 py-1 flex items-center gap-2"
            >
              <UIcon name="i-heroicons-paper-clip" class="w-4 h-4" />
              <span class="max-w-xs truncate">{{ selectedFile.name }}</span>
              <UButton
                icon="i-heroicons-x-mark"
                size="2xs"
                color="gray"
                variant="ghost"
                class="ml-1 rounded-full hover:bg-gray-200"
                @click="removeFile"
              />
            </UBadge>
          </div>

          <UTextarea
            v-model="replyMessage"
            placeholder="Энд хариугаа бичнэ үү..."
            :rows="4"
            class="w-full"
          />

          <div class="flex items-center justify-between">
            <div class="w-full max-w-xs">
              <input
                ref="fileInputRef"
                type="file"
                class="hidden"
                @change="handleFileSelect"
              />
              <UButton
                icon="i-heroicons-paper-clip"
                color="gray"
                variant="ghost"
                size="sm"
                label="Файл хавсаргах"
                @click="$refs.fileInputRef.click()"
              />
            </div>

            <UButton
              color="primary"
              icon="i-heroicons-paper-airplane"
              @click="sendReply"
              :disabled="!replyMessage && !selectedFile"
            >
              Илгээх
            </UButton>
          </div>
        </div>
      </template>
    </UCard>
  </div>
</template>
