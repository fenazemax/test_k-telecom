import * as yup from 'yup'

export const recipeSchema = yup.object({
  name: yup.string().required('Название рецепта обязательно'),

  ingredients: yup
    .array()
    .of(yup.string().trim().required())
    .transform((value, originalValue) => {
      if (Array.isArray(originalValue)) return originalValue
      if (typeof originalValue === 'string') {
        return originalValue
          .split('.')
          .map((item) => item.trim())
          .filter((item) => item.length > 0)
      }
      return []
    })
    .required('Ингредиенты обязательны')
    .min(1, 'Должен быть хотя бы один ингредиент'),

  category: yup.string().required('Категория обязательна'),
  comment: yup.string(),
})
