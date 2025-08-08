import { useForm } from 'vee-validate'
import { registerSchema } from '../validation/schema'
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'
import { useUserStore } from '@/entities/user/model/store'
import type { TUser } from '@/entities/user/model/types'
import { computed } from 'vue'

export const useRegisterForm = () => {
  const router = useRouter()
  const message = useMessage()
  const userStore = useUserStore()

  const { handleSubmit, values, meta } = useForm({
    validationSchema: registerSchema,
  })

  const isFormValid = computed(
    () => meta.value.valid && !!values.login && !!values.password && !!values.name,
  )

  const onSubmit = handleSubmit(async (formValues) => {
    console.log('Submit started', formValues)
    const newUser: TUser = {
      login: formValues.login,
      password: formValues.password,
      name: formValues.name,
    }
    const success = await userStore.registerUser(newUser)
    console.log('Register returned', success)

    if (!success) {
      const error = userStore.error
      message.error(error ?? 'Ошибка регистрации')
    } else {
      message.success('Регистрация прошла успешно')
      router.push('/')
    }
  })

  const handleRedirect = () => {
    router.push('/login')
  }

  return {
    onSubmit,
    handleRedirect,
    isFormValid,
  }
}
