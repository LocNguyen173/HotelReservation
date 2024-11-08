import { createRouter, createWebHistory } from 'vue-router'
import clientRoutes from '@/modules/client/router/ClientRouter'
import adminRoutes from '@/modules/admin/router/AdminRouter'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...clientRoutes,
    ...adminRoutes
  ]
})

console.log('Router Configuration:', router.options.routes)

// Navigation guards
// router.beforeEach((to, from, next) => {
//   if (to.path.startsWith('/admin')) {
//     const adminToken = localStorage.getItem('adminToken')
//     if (!adminToken && to.path !== '/admin/login') {
//       next('/admin/login')
//     } else {
//       next()
//     }
//   } else if (to.meta.requiresAuth && !localStorage.getItem('token')) {
//     next('/login')
//   } else {
//     next()
//   }
// })

export default router