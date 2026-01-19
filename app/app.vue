<script setup lang="ts">
// Хэрэв auto-import ажиллахгүй бол гараар дуудаж өгнө
import { useColorMode } from "#imports";

const colorMode = useColorMode();
colorMode.preference = "light";
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
  <UColorModeSwitch />
</template>
