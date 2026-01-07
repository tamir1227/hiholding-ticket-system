<template>
  <div>
    <h2>Ticket #673149-ebarimt</h2>
  </div>
  <div class="flex justify-end mb-4">
    <UButton color="neutral" icon="i-lucide-terminal" class="mb-4"
      >Илгээх</UButton
    >
  </div>
  <UCard>
    <template #header>
      <div class="flex items-center justify-between">
        <div>
          <h3 class="font-semibold text-gray-700">Bolor-Erdene Hongorzul</h3>
          <p class="text-xs text-gray-500">Support Team</p>
        </div>
        <UBadge color="gray" variant="soft">2025/06/09 (14:51)</UBadge>
      </div>
    </template>
    <UTextarea
      placeholder="Энд хариугаа бичнэ үү..."
      :rows="12"
      class="w-full"
    />

    <div
      class="h-[300px] overflow-y-auto bg-gray-50/50 rounded-lg p-6 border border-dashed border-gray-300"
    >
      <div class="text-gray-800 text-sm space-y-4">
        <p>Өдрийн мэнд,</p>

        <p>
          Тантай утсаар холбогдсоны дагуу НӨАТ баримтыг бид удахгүй бүртгэлтэй
          и-мэйл хаягаар илгээх болно.
        </p>

        <div class="pt-4 border-t border-gray-200 mt-4">
          <p>Баярлалаа.</p>
          <p class="font-semibold mt-1">Bolor-erdene Kh</p>
          <p class="text-xs text-gray-500 uppercase">Support Team</p>
        </div>
      </div>
    </div>
    <div class="flex items-center justify-between">
      <div>
        <h3 class="font-semibold text-gray-700">Delgerdalai Ynjmaa</h3>
        <p class="text-xs text-gray-500">Guest</p>
      </div>
      <UBadge color="gray" variant="soft">2025/06/09 (14:13)</UBadge>
    </div>
    <div
      class="h-[200px] overflow-y-auto bg-gray-50/50 border border-dashed border-gray-300"
    >
      <div class="text-gray-800 text-sm space-y-4">
        <p>99107092</p>
      </div>
    </div>
    <div class="flex items-center justify-between">
      <div>
        <h3 class="font-semibold text-gray-700">Bolor-Erdene Hongorzul</h3>
        <p class="text-xs text-gray-500">Support Team</p>
      </div>
      <UBadge color="gray" variant="soft">2025/06/09 (14:05)</UBadge>
    </div>
    <div
      class="h-[300px] overflow-y-auto bg-gray-50/50 rounded-lg p-6 border border-dashed border-gray-300"
    >
      <div class="text-gray-800 text-sm space-y-4">
        <p>Сайн байна уу?Танд холбоо барих дугаар үлдээнэ үү?</p>

        <div class="pt-4 border-t border-gray-200 mt-4">
          <p>Баярлалаа.</p>
          <p class="font-semibold mt-1">Bolor-erdene Kh</p>
          <p class="text-xs text-gray-500 uppercase">Support Team</p>
        </div>
      </div>
    </div>
  </UCard>
</template>

<script setup></script>

<style lang="scss" scoped></style>
