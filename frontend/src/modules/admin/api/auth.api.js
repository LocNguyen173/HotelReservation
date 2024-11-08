import axiosInstance from '@/shared/utils/axios'

export const authApi = {
  login(credentials) {
    return axiosInstance.post('/api/users/login', credentials)  
  },
  
  logout() {
    localStorage.removeItem('token')
  },

  getCurrentUser() {
    return axiosInstance.get('/api/users/profile')
  }
}