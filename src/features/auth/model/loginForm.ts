import { useForm } from 'vee-validate'
import { loginSchema } from '../validation/schema'
import { useUserStore } from '@/entities/user/model/store'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'

export const useLoginForm = () => {
  const router = useRouter()
  const message = useMessage()
  const userStore = useUserStore()

  const { handleSubmit, meta, values } = useForm({
    validationSchema: loginSchema,
  })

  const isFormValid = computed(() => meta.value.valid && values.login && values.password)

  const onSubmit = handleSubmit(async (formValues) => {
    await userStore.loginUser(formValues.login, formValues.password)

    if (userStore.isAuth) {
      message.success('Вход проведен успешно')
      router.push('/')
    } else {
      message.error(userStore.error || 'Ошибка авторизации')
    }
  })

  const handleRegister = () => {
    router.push('/register')
  }

  return {
    onSubmit,
    handleRegister,
    isFormValid,
  }
}
