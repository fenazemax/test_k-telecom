import { useForm } from 'vee-validate'
import { recipeSchema } from '../validation/schema'
import { computed } from 'vue'
import { useRecipeStore } from '@/entities/receipt/model/store'
import { useUserStore } from '@/entities/user/model/store'
import { useMessage } from 'naive-ui'
import { useRouter } from 'vue-router'
import type { InferType } from 'yup'

type RecipeFormValues = InferType<typeof recipeSchema>

export const useRecipeForm = () => {
  const userStore = useUserStore()
  const recipeStore = useRecipeStore()
  const message = useMessage()
  const router = useRouter()

  const { handleSubmit, meta, values, setFieldValue } = useForm<RecipeFormValues>({
    validationSchema: recipeSchema,
    initialValues: {
      name: '',
      ingredients: [],
      category: '',
      comment: '',
    },
  })

  const isFormValid = computed(
    () =>
      meta.value.valid &&
      values.name.trim().length > 0 &&
      values.category.trim().length > 0 &&
      Array.isArray(values.ingredients) &&
      values.ingredients.length > 0,
  )

  const onSubmit = handleSubmit(async (formValues) => {
    const newRecipe = {
      ...formValues,
      date: new Date().toISOString(),
      userId: userStore.currentUser!.id!,
    }
    await recipeStore.addNewRecipes(newRecipe)
    if (recipeStore.isAdd) {
      message.success('Рецепт добавлен!')
      router.push('/')
    } else {
      message.error(recipeStore.error || 'Ошибка добавления')
    }
  })

  return {
    onSubmit,
    isFormValid,
    values,
    setFieldValue,
  }
}
