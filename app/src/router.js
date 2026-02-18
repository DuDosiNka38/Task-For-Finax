import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import AuthPage from '@/pages/AuthPage.vue'
import TodoPage from '@/pages/TodoPage.vue'

const routes = [
  { path: '/login', component: AuthPage, meta: { authMode: 'login' } },
  { path: '/register', component: AuthPage, meta: { authMode: 'register' } },
  { path: '/todos', component: TodoPage, meta: { requiresAuth: true } },
  { path: '/', redirect: '/login' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Route guard
router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.token) {
    return '/login'
  }

  if ((to.path === '/login' || to.path === '/register') && auth.token) {
    return '/todos'
  }
})

export default router