<script setup lang="ts">
import { AppLayout, AuthLayout } from '@/widgets/layout'
import { NMessageProvider } from 'naive-ui'

import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const currentLayout = computed(() => {
  const layout = route?.meta?.layout
  return layout === 'auth' ? AuthLayout : AppLayout
})
</script>

<template>
  <n-message-provider>
    <component :is="currentLayout"></component>
  </n-message-provider>
</template>

<style scoped></style>
