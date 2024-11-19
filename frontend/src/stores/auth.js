import { defineStore } from 'pinia'
import axios from '@/shared/utils/axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token'),
    user: JSON.parse(localStorage.getItem('user')),
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    userRole: (state) => state.user?.role_name
  },

  actions: {
    setToken(token) {
      this.token = token
      localStorage.setItem('token', token)
    },

    setUser(user) {
      this.user = user
      localStorage.setItem('user', JSON.stringify(user))
    },

    async login(credentials) {
      try {
        this.loading = true
        const response = await axios.post('/api/users/login', credentials)
        const { token, ...user } = response.data
        this.setToken(token)
        this.setUser(user)
        return { success: true }
      } catch (error) {
        this.error = error.response?.data?.message || 'Đăng nhập thất bại'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async refreshToken() {
      try {
        const response = await axios.post('/api/auth/refresh', {}, {
          headers: {
            Authorization: `Bearer ${this.token}`
          }
        })
        
        if (!response.data?.token) {
          throw new Error('Không nhận được token mới')
        }
        
        this.setToken(response.data.token)
        return response.data.token
      } catch (error) {
        console.error('Refresh token error:', error)
        this.logout()
        throw error
      }
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
})