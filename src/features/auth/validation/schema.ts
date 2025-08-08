import * as yup from 'yup'

export const registerSchema = yup.object({
  login: yup.string().required('Логин oбязателен'),
  password: yup
    .string()
    .required('Пароль обязателен')
    .min(8, 'Пароль должен содержать не менее 8 символов'),
  name: yup.string().required('Имя обязательно'),
})

export const loginSchema = yup.object({
  login: yup.string().required('Логин oбязателен'),
  password: yup
    .string()
    .required('Пароль обязателен')
    .min(8, 'Пароль должен содержать не менее 8 символов'),
})
