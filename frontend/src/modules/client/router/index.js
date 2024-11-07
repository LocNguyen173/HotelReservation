import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/home/Home.vue';
import RoomList from '../views/rooms/RoomList.vue';
import RoomDetail from '../views/rooms/RoomDetail.vue';
import BookingHistory from '../views/bookings/BookingHistory.vue';
import AuthCallback from '../views/auth/AuthCallback.vue';
import Login from '../views/account/login.vue';
import Register from '../views/account/register.vue';
import GoogleCallback from '../views/auth/GoogleCallback.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/rooms',
    name: 'RoomList',
    component: RoomList
  },
  {
    path: '/rooms/:id',
    name: 'RoomDetail',
    component: RoomDetail
  },
  {
    path: '/bookings',
    name: 'BookingHistory',
    component: BookingHistory,
    meta: { requiresAuth: true }
  },

  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/auth/callback',
    name: 'GoogleCallback',
    component: GoogleCallback
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Navigation guard
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !localStorage.getItem('token')) {
    next('/');
  } else {
    next();
  }
});

export default router;