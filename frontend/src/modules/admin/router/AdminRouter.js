import AdminHome from '../views/dashboard/AdminHome.vue'
import UserManagement from '../views/users/UserManagement.vue'
import AdminLogin from '../views/dashboard/AdminLogin.vue'
import RoomManagement from '../views/rooms/RoomManagement.vue'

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
  }
  // Các route khác có thể thêm sau như:
  // /admin/rooms
  // /admin/room-types
  // /admin/users
  // /admin/bookings
]



export default adminRoutes