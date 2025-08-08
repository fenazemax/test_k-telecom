<script setup lang="ts">
import { NFlex, NFormItem, NInput } from 'naive-ui'
import { useField } from 'vee-validate'
import { computed } from 'vue'

const props = defineProps<{
  type?: 'password' | 'textarea'
  required?: boolean
  label: string
  name?: string
}>()

const model = defineModel<string>()

const isControlled = computed(() => !!props.name)

const field = isControlled.value ? useField<string>(() => props.name!) : null

const modelValue = computed({
  get: () => {
    if (field) {
      return field.value.value
    }
    return model.value || ''
  },
  set: (val: string) => {
    if (field) {
      field.setValue(val)
    }
    model.value = val
  },
})

const errorMessage = computed(() => {
  return field?.errorMessage.value
})

const handleBlur = () => {
  if (field) {
    field.handleBlur()
  }
}
</script>

<template>
  <n-form-item
    :label="props.label"
    :required="props.required"
    :validation-status="errorMessage ? 'error' : undefined"
  >
    <n-flex vertical>
      <div class="w-xs">
        <n-input
          v-model:value="modelValue"
          :type="props.type ?? 'text'"
          :show-password-on="props.type === 'password' ? 'click' : undefined"
          @blur="handleBlur"
        ></n-input>
      </div>
      <span v-if="errorMessage" class="text-xs text-red-400">{{ errorMessage }}</span>
    </n-flex>
  </n-form-item>
</template>

<style scoped></style>
