<script setup lang="ts">
import { fetchUserRecipes } from '@/entities/receipt/api'
import type { TRecipe } from '@/entities/receipt/model/types'
import { useUserStore } from '@/entities/user/model/store'
import RecipesList from '@/features/recipes/ui/RecipesList.vue'
import HeaderBar from '@/widgets/header/HeaderBar.vue'
import { onMounted, ref } from 'vue'

const userStore = useUserStore()
const recipes = ref<TRecipe[]>([])

onMounted(async () => {
  if (userStore.currentUser?.id) {
    recipes.value = await fetchUserRecipes(userStore.currentUser.id)
  }
})
</script>

<template>
  <div class="flex flex-col mr-auto ml-auto w-7xl p-5 h-screen bg-white">
    <header-bar />
    <recipes-list :array="recipes" />
  </div>
</template>
