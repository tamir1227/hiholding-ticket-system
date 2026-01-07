<script setup lang="ts">
// Энд логик код байж болно
</script>

<template>
  <div class="max-w-4xl mx-auto py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Зааварчилгаа</h1>
      <p class="text-gray-500 mt-2">
        Систем ашиглах зааварчилгаатай танилцана уу.
      </p>
    </div>

    <div class="space-y-4">
      <UCard>
        <template #header>
          <div class="flex items-center gap-3">
            <div class="p-2 bg-primary-50 rounded-lg">
              <UIcon
                name="i-lucide-pencil-line"
                class="w-5 h-5 text-primary-600"
              />
            </div>
            <h3 class="font-semibold text-gray-900">
              Хэрхэн хүсэлт илгээх вэ?
            </h3>
          </div>
        </template>
        <div class="text-gray-600 text-sm space-y-2">
          <p>1. Зүүн цэснээс "Тусламжийн хүсэлт нээх" товчийг дарна.</p>
          <p>2. Гарч ирсэн форм дээр нэр, и-мэйл, асуудлын төрлөө сонгоно.</p>
          <p>3. "Илгээх" товчийг дарснаар таны хүсэлт бүртгэгдэнэ.</p>
        </div>
      </UCard>

      <UCard>
        <template #header>
          <div class="flex items-center gap-3">
            <div class="p-2 bg-primary-50 rounded-lg">
              <UIcon name="i-lucide-search" class="w-5 h-5 text-primary-600" />
            </div>
            <h3 class="font-semibold text-gray-900">Хүсэлтийн явц шалгах</h3>
          </div>
        </template>
        <p class="text-gray-600 text-sm">
          "Миний хүсэлтүүд" цэс рүү орж өмнө илгээсэн хүсэлтүүдийнхээ төлөвийг
          (Шинэ, Судалж байгаа, Хаагдсан) харах боломжтой.
        </p>
      </UCard>
    </div>
  </div>
</template>
