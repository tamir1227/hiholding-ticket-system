<template>
  <div class="max-w-4xl mx-auto">
    <div class="mb-8 text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Түгээмэл асуултууд</h1>
      <p class="text-gray-500">
        Таны асуулт энд байхгүй бол бидэнд хүсэлт илгээнэ үү.
      </p>
    </div>

    <UCard>
      <UAccordion
        :items="items"
        variant="soft"
        size="lg"
        class="divide-y divide-gray-100"
      />
    </UCard>

    <div
      class="mt-8 text-center bg-blue-50 rounded-xl p-6 border border-blue-100"
    >
      <h3 class="font-semibold text-blue-900 mb-2">
        Асуултынхаа хариуг олсонгүй юу?
      </h3>
      <p class="text-blue-700/80 text-sm mb-4">
        Бид танд туслахад бэлэн байна.
      </p>
      <UButton to="/help/create" color="primary" icon="i-lucide-message-circle">
        Тусламжийн хүсэлт нээх
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
// Асуулт хариултын дата
const items = [
  {
    label: "Нууц үгээ мартсан бол яах вэ?",
    icon: "i-lucide-lock",
    content:
      'Нэвтрэх хэсгийн доод талд байрлах "Нууц үг сэргээх" товч дээр даран бүртгэлтэй и-мэйл хаягаа оруулснаар таны и-мэйл рүү нууц үг сэргээх холбоос илгээгдэх болно.',
  },
  {
    label: "Хүсэлтийн хариу хэр удаж ирдэг вэ?",
    icon: "i-lucide-clock",
    content:
      "Энгийн хүсэлтүүдэд ажлын 8 цагийн дотор, яаралтай төлөвтэй хүсэлтэд 1-2 цагийн дотор хариу өгдөг. Ачааллаас хамааран цаг өөрчлөгдөх боломжтой.",
  },
  {
    label: "Илгээсэн хүсэлтээ засварлаж болох уу?",
    icon: "i-lucide-edit",
    content:
      "Нэгэнт илгээсэн хүсэлтийг засварлах боломжгүй. Хэрэв та мэдээлэл дутуу оруулсан бол тухайн хүсэлт дээрээ нэмэлт тайлбар (comment) бичих эсвэл шинээр хүсэлт үүсгэнэ үү.",
  },
  {
    label: "Файл хавсаргахад алдаа заагаад байна?",
    icon: "i-lucide-paperclip",
    content:
      "Манай системд нэг удаад дээд тал нь 10MB хэмжээтэй файл хавсаргах боломжтой. Мөн зөвхөн JPG, PNG, PDF өргөтгөлтэй файлуудыг дэмждэг.",
  },
  {
    label: "Оператортой шууд холбогдох боломжтой юу?",
    icon: "i-lucide-phone",
    content:
      "Тийм ээ, та яаралтай үед 7700-XXXX дугаарт залгаж манай оператортой шууд холбогдох боломжтой. Ажлын цаг: 09:00 - 18:00.",
  },
];
</script>
