<script setup lang="ts">
import type { TRecipe } from '@/entities/receipt/model/types'
import dayjs from 'dayjs'

const props = defineProps<{
  array: TRecipe[]
}>()
</script>

<template>
  <ul class="pt-10">
    <li
      v-for="receipe in props.array"
      :key="receipe.id"
      class="mb-5 rounded-lg flex flex-col gap-2 border-b border-gray-300 pb-5"
    >
      <h3 class="mb-5 text-2xl">{{ receipe.name }}</h3>
      <p class="text-lg">
        Ингридиенты:
        <span
          class="bg-gray-200 pl-2 pr-2 rounded-md mr-2 p-px text-sm"
          v-for="ingridient in receipe.ingredients"
          :key="ingridient"
          >{{ ingridient }}</span
        >
      </p>
      <p class="bg-gray-200 pl-2 pr-2 rounded-md mr-2 p-px text-sm w-fit">
        Категория: {{ receipe.category }}
      </p>
      <p class="text-gray-500 italic">Добавлено: {{ dayjs(receipe.date).format('DD/MM/YYYY') }}</p>
    </li>
  </ul>
</template>

<style scoped></style>
