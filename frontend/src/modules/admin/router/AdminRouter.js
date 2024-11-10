import AdminHome from '../views/dashboard/AdminHome.vue'
import UserManagement from '../views/users/UserManagement.vue'
import AdminLogin from '../views/dashboard/AdminLogin.vue'
import RoomManagement from '../views/rooms/RoomManagement.vue'
import RoomTypeManagement from '../views/rooms/RoomTypeManagement.vue'
import BookingsManagement from '../views/bookings/BookingsManagement.vue'
import AdminEditProfile from '../views/users/AdminEditProfile.vue'

const adminRoutes = [
  {
    path: '/admin/',
    name: 'admin-home',
    component: AdminHome,
    meta: {
      requiresAuth: true,
      isAdmin: true
    }
  },
  {
    path: '/admin/users',
    name: 'admin-users',
    component: UserManagement,
    meta: {
      requiresAuth: true,
      isAdmin: true
    }
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: AdminLogin,
    meta: {
      requiresAuth: false
    }
  },
  {
    path: '/admin/rooms',
    name: 'admin-rooms',
    component: RoomManagement,
    meta: {
      requiresAuth: true,
      isAdmin: true
    }
  },
  {
    path: '/admin/room-types',
    name: 'admin-room-types',
    component: RoomTypeManagement,
    meta: {
      requiresAuth: true,
      isAdmin: true
    }
  },
  {
    path: '/admin/edit-profile',
    name: 'admin-edit-profile',
    component: AdminEditProfile,
    meta: {
      requiresAuth: true,
      isAdmin: true
    }
  },
  {
    path: '/admin/bookings',
    name: 'admin-bookings',
    component: BookingsManagement,
    meta: {
      requiresAuth: true,
      isAdmin: true
    }
  }
  
]



export default adminRoutes