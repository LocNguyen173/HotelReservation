import { createRouter, createWebHistory } from 'vue-router';
import clientRoutes from '@/modules/client/router/ClientRouter';
import adminRoutes from '@/modules/admin/router/AdminRouter';

const router = createRouter({
  history: createWebHistory(),
  routes: [...clientRoutes, ...adminRoutes]
});

console.log('Router Configuration:', router.options.routes);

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

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role_name');

  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!token) {
      next('/admin/login');
    } else if (to.matched.some((record) => record.meta.requiresAdmin) && role !== 'Admin') {
      next('/admin/login');
    } else {
      next();
    }
  } else if (to.matched.some((record) => record.meta.requiresGuest) && token) {
    next('/admin/');
  } else {
    next();
  }
});

export default router;
