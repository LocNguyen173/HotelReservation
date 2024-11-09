import axiosInstance from '@/shared/utils/axios'

export const userApi = {
  getUsers() {
    return axiosInstance.get('/api/users')
  },

  createUser(userData) {
    return axiosInstance.post('/api/users/create', userData)
  },

  updateUser(userId, userData) {
    return axiosInstance.put(`/api/users/${userId}`, userData)
  },

  deleteUser(userId) {
    return axiosInstance.delete(`/api/users/${userId}`)
  }
}