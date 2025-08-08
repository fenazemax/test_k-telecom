<script setup lang="ts">
import { useRecipeStore } from '@/entities/receipt/model/store'
import RecipesList from '@/features/recipes/ui/RecipesList.vue'
import HeaderBar from '@/widgets/header/HeaderBar.vue'
import { computed } from 'vue'

const recipeStore = useRecipeStore()

const allRecipes = computed(() => recipeStore.recipes)
</script>

<template>
  <div class="flex flex-col mr-auto ml-auto w-7xl p-5 h-screen bg-white">
    <header-bar />
    <div class="">
      <recipes-list :array="allRecipes" />
    </div>
  </div>
</template>

<style scoped></style>
