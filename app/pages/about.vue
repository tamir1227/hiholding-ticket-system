<script setup lang="ts">
// Энд шаардлагатай бол SEO meta data нэмж болно
useHead({
  title: "Бидний тухай - Тусламжийн төв",
});
</script>

<template>
  <UContainer class="max-w-3xl py-10">
    <div class="mb-8 text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Бидний тухай</h1>
      <p class="text-gray-500">Таны асуудлыг шийдвэрлэх найдвартай түнш</p>
    </div>

    <UCard class="mb-8">
      <template #header>
        <div class="flex items-center gap-2 text-primary-600 font-semibold">
          <UIcon name="i-heroicons-building-office" class="w-5 h-5" />
          <span>Бид хэн бэ?</span>
        </div>
      </template>

      <div class="space-y-4 text-gray-700 leading-relaxed">
        <p>
          Манай байгууллага нь хэрэглэгчдийнхээ өдөр тутмын үйл ажиллагааг
          саадгүй явуулахад туслах, техникийн болон үйлчилгээний тусламжийг цаг
          алдалгүй хүргэх зорилготойгоор байгуулагдсан.
        </p>
        <p>
          Бид орчин үеийн технологийн шийдлүүдийг ашиглан, хэрэглэгчийн санал
          хүсэлтийг хурдан шуурхай шийдвэрлэж, тав тухтай байдлыг ханган ажиллаж
          байна.
        </p>
      </div>
    </UCard>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
      <UCard>
        <div class="flex flex-col items-center text-center gap-2">
          <UIcon name="i-heroicons-bolt" class="w-8 h-8 text-yellow-500" />
          <h3 class="font-bold text-gray-900">Хурд</h3>
          <p class="text-sm text-gray-500">
            24/7 цагийн турш таны дуудлагыг хүлээн авна.
          </p>
        </div>
      </UCard>

      <UCard>
        <div class="flex flex-col items-center text-center gap-2">
          <UIcon
            name="i-heroicons-shield-check"
            class="w-8 h-8 text-green-500"
          />
          <h3 class="font-bold text-gray-900">Найдвартай</h3>
          <p class="text-sm text-gray-500">
            Мэргэжлийн баг хамт олон танд үйлчилнэ.
          </p>
        </div>
      </UCard>

      <UCard>
        <div class="flex flex-col items-center text-center gap-2">
          <UIcon name="i-heroicons-heart" class="w-8 h-8 text-red-500" />
          <h3 class="font-bold text-gray-900">Сэтгэл ханамж</h3>
          <p class="text-sm text-gray-500">
            Хэрэглэгч бүрийн сэтгэл ханамж бидний тэргүүн зорилго.
          </p>
        </div>
      </UCard>
    </div>
  </UContainer>
</template>
