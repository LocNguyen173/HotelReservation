import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Bookings from '../views/Bookings.vue';
import BookingDetails from '../views/BookingDetails.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/bookings',
    name: 'Bookings',
    component: Bookings,
  },
  {
    path: '/bookings/:id',
    name: 'BookingDetails',
    component: BookingDetails,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;