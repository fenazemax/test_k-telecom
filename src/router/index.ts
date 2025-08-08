import { useUserStore } from '@/entities/user/model/store'
import { routes } from '@/pages'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

router.beforeEach(async (to, from, next) => {
  const user = useUserStore()
  const requireAuth = to.meta.requiresAuth

  document.title = to.meta.title ? String(to.meta.title) : 'Список рецептов'
  console.log(user.isAuth)
  if (requireAuth && !user.isAuth) {
    next('/login')
  } else if (!requireAuth && user.isAuth && to.meta.layout === 'auth') {
    next('/')
  } else next()
})

export default router
