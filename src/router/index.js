import { createRouter, createWebHistory } from 'vue-router'
import { getCurrentUser } from '../api/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: () => import('../views/ProjectList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contractors',
    name: 'Contractors',
    component: () => import('../views/Contractor.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/materials',
    name: 'Materials',
    component: () => import('../views/Material.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫：未登录时跳转到登录页
router.beforeEach(async (to, from, next) => {
  if (to.path === '/login') {
    next()
    return
  }

  if (to.meta.requiresAuth) {
    try {
      const res = await getCurrentUser()
      if (res.data.authenticated) {
        // 将用户信息存入 Vuex 或全局变量（这里简单用 sessionStorage）
        sessionStorage.setItem('currentUser', JSON.stringify({
          username: res.data.username,
          role: res.data.role
        }))
        next()
      } else {
        next('/login')
      }
    } catch (error) {
      next('/login')
    }
  } else {
    next()
  }
})

export default router