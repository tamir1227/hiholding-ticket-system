<script setup lang="ts">
// Tab-уудын тохиргоо
const items = [
  {
    slot: "login",
    label: "Нэвтрэх",
  },
  {
    slot: "register",
    label: "Бүртгүүлэх",
  },
];

// Нэвтрэх хэсгийн дата
const loginData = reactive({
  email: "",
  password: "",
});

// Бүртгүүлэх хэсгийн дата (Энийг дутуу бичсэнээс болж алдаа гарч магадгүй байсан)
const registerData = reactive({
  name: "",
  email: "",
  password: "",
  phone: "",
});

// Submit хийх үед ажиллах функц
const handleLogin = () => {
  console.log("Login:", loginData);
};

const handleRegister = () => {
  console.log("Register:", registerData);
};
</script>

<template>
  <div class="flex justify-center items-center min-h-[80vh] py-10">
    <UCard class="w-full max-w-md">
      <div class="mb-6 text-center">
        <h1 class="text-2xl font-bold text-gray-900">Тавтай морилно уу</h1>
        <p class="text-gray-500 text-sm mt-1">
          Системд нэвтрэх эсвэл шинээр бүртгүүлнэ үү.
        </p>
      </div>

      <UTabs :items="items" class="w-full">
        <template #login="{ item }">
          <UCard class="mt-4">
            <div class="space-y-4">
              <UFormGroup label="И-мэйл хаяг" required>
                <UInput
                  v-model="loginData.email"
                  icon="i-lucide-mail"
                  placeholder="name@example.com"
                />
              </UFormGroup>

              <UFormGroup label="Нууц үг" required>
                <UInput
                  v-model="loginData.password"
                  type="password"
                  icon="i-lucide-lock"
                  placeholder="********"
                />
                <div class="text-right mt-1">
                  <UButton
                    variant="link"
                    :padded="false"
                    to="/forgot-password"
                    size="xs"
                  >
                    Нууц үгээ мартсан уу?
                  </UButton>
                </div>
              </UFormGroup>

              <UButton block @click="handleLogin" color="primary">
                Нэвтрэх
              </UButton>
            </div>
          </UCard>
        </template>

        <template #register="{ item }">
          <UCard class="mt-4">
            <div class="space-y-4">
              <UFormGroup label="Таны нэр" required>
                <UInput
                  v-model="registerData.name"
                  icon="i-lucide-user"
                  placeholder="Бат-Эрдэнэ"
                />
              </UFormGroup>

              <UFormGroup label="Утасны дугаар" required>
                <UInput
                  v-model="registerData.phone"
                  icon="i-lucide-phone"
                  placeholder="9911xxxx"
                />
              </UFormGroup>

              <UFormGroup label="И-мэйл хаяг" required>
                <UInput
                  v-model="registerData.email"
                  icon="i-lucide-mail"
                  placeholder="name@example.com"
                />
              </UFormGroup>

              <UFormGroup label="Нууц үг зохиох" required>
                <UInput
                  v-model="registerData.password"
                  type="password"
                  icon="i-lucide-lock"
                />
              </UFormGroup>

              <UButton block variant="solid" @click="handleRegister">
                Бүртгүүлэх
              </UButton>
            </div>
          </UCard>
        </template>
      </UTabs>
    </UCard>
  </div>
</template>
