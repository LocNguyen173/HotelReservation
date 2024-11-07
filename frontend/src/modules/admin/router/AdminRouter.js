import AdminHome from '../views/dashboard/AdminHome.vue'

const adminRoutes = [
  {
    path: '/admin',
    name: 'admin-home',
    component: AdminHome,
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