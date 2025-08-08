import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { TRecipe } from './types'
import { addRecipes, deleteRecipe, fetchRecipes } from '../api'

export const useRecipeStore = defineStore('recipe', () => {
  const recipes = ref<TRecipe[]>([])
  const error = ref<string | null>()
  const isAdd = ref(false)

  const fetchAllRecipes = async () => {
    try {
      const res = await fetchRecipes()

      recipes.value = res
    } catch (err) {
      console.log('failed to get receipes from server', err)
      error.value = 'Не удалось загрузить рецепты'
    }
  }

  const addNewRecipes = async (newReceipt: TRecipe) => {
    try {
      const res = await addRecipes(newReceipt)
      const receipt = res
      recipes.value.push(receipt)
      isAdd.value = true
    } catch (err) {
      console.log('Не удалось добавить рецепт', err)
      error.value = 'Не удалось добавить рецетп'
      isAdd.value = false
    }
  }

  const asyncDeleteReceipe = async (receipeid: string) => {
    try {
      await deleteRecipe(receipeid)
      recipes.value.filter((rec) => rec.id === receipeid)
    } catch (err) {
      console.log('Не удалось удалить рецепт', err)
      error.value = 'Не удалось удалить рецепт'
    }
  }

  return {
    error,
    recipes,
    fetchAllRecipes,
    addNewRecipes,
    asyncDeleteReceipe,
    isAdd,
  }
})
