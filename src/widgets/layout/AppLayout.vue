<script setup lang="ts">
import { useRecipeStore } from '@/entities/receipt/model/store'
import { onMounted } from 'vue'

const recipeStore = useRecipeStore()

onMounted(async () => {
  await recipeStore.fetchAllRecipes()
})
</script>

<template>
  <div class="bg-green-50 h-screen">
    <router-view />
  </div>
</template>

<style scoped></style>
