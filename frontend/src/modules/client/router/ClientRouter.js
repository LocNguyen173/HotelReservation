import ClientLayout from '../components/layout/ClientLayout.vue';


const clientRoutes = [
  {
    path: '/',
    component: ClientLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../views/home/Home.vue')
      },
      {
        path: 'rooms',
        name: 'RoomList',
        component: () => import('../views/rooms/RoomList.vue')
      },
      {
        path: 'rooms/types/:type_id',
        name: 'RoomTypeDetail',
        component: () => import('../views/rooms/RoomTypeDetail.vue')
      },
      {
        path: 'rooms/:id',
        name: 'RoomDetail',
        component: () => import('../views/rooms/RoomDetail.vue')
      },
      {
        path: 'bookings',
        name: 'BookingHistory',
        component: () => import('../views/bookings/BookingHistory.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'login',
        name: 'Login',
        component: () => import('../views/account/login.vue')
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('../views/account/register.vue')
      },
      {
        path: 'auth/callback',
        name: 'GoogleCallback',
        component: () => import('../views/auth/GoogleCallback.vue')
      },
      {
        path:'/bookings/:id',
        name: 'BookingDetails',
        component: () => import('../views/bookings/BookingHistory.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/search-result',
        name: 'SearchResult',
        component: () => import('../views/search/SearchResult.vue')
      },
      {
        path: '/services',
        name: 'ServicesList',
        component: () => import('../views/services/servicesList.vue')
      }
    ]
  }
];

export default clientRoutes