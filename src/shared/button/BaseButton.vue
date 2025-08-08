<script setup lang="ts">
import { NButton, NIcon } from 'naive-ui'
import { defineAsyncComponent } from 'vue'

const props = defineProps<{
  type?: 'error' | 'primary'
  icon?: 'Delete' | 'Add' | 'Logout'
  attrType?: 'button' | 'submit'
  quaternary?: boolean
  disable?: boolean
}>()

const iconVariant = defineAsyncComponent(() => import(`@/shared/icons/${props.icon}Icon.vue`))

const emit = defineEmits<{
  (e: 'click'): void
}>()
</script>

<template>
  <n-button
    :type="props.type ?? 'default'"
    :quaternary="props.quaternary ?? false"
    :disabled="props.disable ?? false"
    @click="emit('click')"
  >
    <n-icon v-if="icon">
      <component :is="iconVariant"></component>
    </n-icon>
    <slot />
  </n-button>
</template>

<style scoped></style>
