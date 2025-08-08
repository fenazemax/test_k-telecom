import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { TUser, AuthResponse } from './types'
import { api } from '@/shared/api/axios'

const STORAGE_TOKEN = 'accessToken'
const STORAGE_USER = 'user'

export const useUserStore = defineStore('user', () => {
  const isAuth = ref(false)
  const users = ref<TUser[]>([])
  const currentUser = ref<TUser | null>(null)
  const error = ref<string | null>(null)
  const loading = ref(false)

  const saveSession = (payload: AuthResponse) => {
    localStorage.setItem(STORAGE_TOKEN, payload.accessToken)
    localStorage.setItem(STORAGE_USER, JSON.stringify(payload.user))
    currentUser.value = payload.user
    isAuth.value = true
    error.value = null
  }

  const clearSession = () => {
    localStorage.removeItem(STORAGE_TOKEN)
    localStorage.removeItem(STORAGE_USER)
    isAuth.value = false
    currentUser.value = null
  }

  const loginUser = async (login: string, password: string) => {
    loading.value = true
    try {
      const { data } = await api.post<AuthResponse>('/login', {
        email: login,
        password,
      })
      saveSession(data)
      return true
    } catch (err) {
      error.value = 'Неверный логин или пароль'
      clearSession()
      console.log(err)
      return false
    } finally {
      loading.value = false
    }
  }

  const registerUser = async (newUser: Omit<TUser, 'id'> & { password: string }) => {
    loading.value = true
    try {
      const { data } = await api.post<AuthResponse>('/register', {
        password: newUser.password,
        email: newUser.login,
      })
      saveSession(data)
      return true
    } catch (e) {
      console.log(e)
      error.value = 'Не удалось зарегистрироваться'
      clearSession()
      return false
    } finally {
      loading.value = false
    }
  }

  const logoutUser = () => {
    clearSession()
  }

  const initAuth = async () => {
    const token = localStorage.getItem(STORAGE_TOKEN)
    const rawUser = localStorage.getItem(STORAGE_USER)
    console.log('token', token)
    console.log('user', rawUser)

    if (!token || !rawUser) {
      clearSession()
      return
    }

    try {
      const parsed = JSON.parse(rawUser) as TUser

      console.log(1)
      await api.get(`/660/users/${parsed.id}`)
      console.log(2)
      currentUser.value = parsed
      isAuth.value = true
      error.value = null
    } catch {
      clearSession()
    }
  }

  return {
    isAuth,
    users,
    currentUser,
    error,
    loading,
    loginUser,
    registerUser,
    logoutUser,
    initAuth,
  }
})
