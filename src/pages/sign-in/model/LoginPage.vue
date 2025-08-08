<script setup lang="ts">
import { LoginForm } from '@/features/auth'
import RegisterForm from '@/features/auth/ui/RegisterForm.vue'
import { NFlex } from 'naive-ui'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const currentAuth = computed(() => (route.path === '/register' ? RegisterForm : LoginForm))
</script>

<template>
  <n-flex vertical align="center" justify="center">
    <h1 class="text-black font-semibold pt-5 text-xl">
      {{ currentAuth === RegisterForm ? 'Регистрация' : 'Вход на сайт' }}
    </h1>
    <component :is="currentAuth"></component>
  </n-flex>
</template>

<style scoped></style>
