<script setup lang="ts">
import RecipeForm from '@/features/recipes/ui/RecipeForm.vue'
import HeaderBar from '@/widgets/header/HeaderBar.vue'
</script>

<template>
  <div class="flex flex-col mr-auto ml-auto w-7xl p-5 h-screen bg-white">
    <header-bar />
    <div class="mr-10 ml-10 pt-10 w-sm">
      <recipe-form />
    </div>
  </div>
</template>

<style scoped></style>
