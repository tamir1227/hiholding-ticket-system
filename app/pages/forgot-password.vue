<script setup lang="ts">
// И-мэйл хадгалах хувьсагч
const email = ref("");
const isSubmitted = ref(false);

// Илгээх товч дарах үед ажиллах
const handleReset = () => {
  if (!email.value) return;

  // Энд API руу хүсэлт илгээх код бичигдэнэ
  console.log("Reset link sent to:", email.value);

  // Амжилттай илгээсэн гэсэн мессеж харуулахын тулд
  isSubmitted.value = true;
};
</script>

<template>
  <div class="flex justify-center items-center min-h-[80vh] py-10">
    <UCard class="w-full max-w-md">
      <div class="text-center mb-6">
        <h1 class="text-2xl font-bold text-gray-900">Нууц үг сэргээх</h1>
        <p class="text-gray-500 text-sm mt-1">
          Бүртгэлтэй и-мэйл хаягаа оруулна уу. Бид танд нууц үг сэргээх холбоос
          илгээх болно.
        </p>
      </div>

      <div v-if="isSubmitted" class="text-center space-y-4">
        <div class="p-4 bg-green-50 text-green-700 rounded-lg text-sm">
          И-мэйл амжилттай илгээгдлээ! <br />
          Та и-мэйлээ шалгана уу.
        </div>
        <UButton to="/login" variant="ghost"> Нэвтрэх хэсэг рүү буцах </UButton>
      </div>

      <div v-else class="space-y-4">
        <UFormGroup label="И-мэйл хаяг" required>
          <UInput
            v-model="email"
            icon="i-lucide-mail"
            placeholder="name@example.com"
            autofocus
          />
        </UFormGroup>

        <UButton block color="primary" @click="handleReset">
          Холбоос илгээх
        </UButton>

        <div class="text-center mt-2">
          <UButton to="/login" variant="link" size="sm"> Буцах </UButton>
        </div>
      </div>
    </UCard>
  </div>
</template>
