import type { RouteRecordRaw } from 'vue-router'

export const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'MyPage',
    component: () => import('@/pages/receipt-my/model/MyPage.vue'),
    meta: { requiresAuth: true, title: 'Мои рецепты', layout: 'app' },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/sign-in/model/LoginPage.vue'),
    meta: { requiresAuth: false, title: 'Вход на сайт', layout: 'auth' },
  },
  {
    path: '/add',
    name: 'add',
    component: () => import('@/pages/receipt-add/model/AddPage.vue'),
    meta: { requiresAuth: true, title: 'Добавить рецепт', layout: 'app' },
  },
  {
    path: '/all',
    name: 'all',
    component: () => import('@/pages/receipt-all/model/AllPage.vue'),
    meta: { requiresAuth: true, title: 'Список рецептов', layout: 'app' },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/pages/sign-in/model/LoginPage.vue'),
    meta: { requiresAuth: false, title: 'Вход на сайт', layout: 'auth' },
  },
]
