import { api } from '@/shared/api/axios'
import type { TRecipe } from '../model/types'

export const fetchRecipes = async () => {
  const res = await api.get<TRecipe[]>('/recipes')
  return res.data
}

export const addRecipes = async (newRecipe: TRecipe) => {
  const res = await api.post<TRecipe>('/recipes', newRecipe)
  return res.data
}

export const deleteRecipe = async (recId: string) => {
  await api.delete(`/recipes/${recId}`)
}

export const fetchUserRecipes = async (id: string) => {
  const res = await api.get<TRecipe[]>('/recipes', {
    params: {
      userId: id,
    },
  })
  return res.data
}
