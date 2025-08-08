<script setup lang="ts">
import { useUserStore } from '@/entities/user/model/store'
import { BaseButton } from '@/shared/button'
import { NFlex } from 'naive-ui'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const userStore = useUserStore()
const router = useRouter()

const handleLogout = () => {
  userStore.logoutUser()
  router.push('/login')
}
</script>

<template>
  <div class="border-b border-gray-300 pb-5 w-full">
    <n-flex align="center" justify="space-around">
      <h2 class="text-4xl">{{ route.meta.title }}</h2>
      <n-flex>
        <base-button quaternary>
          <router-link :to="route.path === '/all' ? '/' : '/all'">
            {{ route.path === '/all' ? 'К своим рецептам' : 'Все рецепты' }}
          </router-link>
        </base-button>
        <base-button type="primary">
          <router-link :to="route.path === '/add' ? '/' : '/add'">{{
            route.path === '/add' ? 'Мои рецепты' : 'Добавить рецепт'
          }}</router-link>
        </base-button>
      </n-flex>
      <base-button @click="handleLogout" icon="Logout">Выход</base-button>
    </n-flex>
  </div>
</template>

<style scoped></style>
