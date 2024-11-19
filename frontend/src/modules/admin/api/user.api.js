import axiosInstance from '@/shared/utils/axios';

export const userApi = {
  getUsers() {
    return axiosInstance.get('/api/users');
  },

  createUser(userData) {
    return axiosInstance.post('/api/users/create', userData);
  },

  getUserById(userId) {
    return axiosInstance.get(`/api/users/${userId}`);
  },

  updateAvatar(userId, formData) {
    return axiosInstance.put(`/api/users/${userId}/avatar`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },

  updateUser(userId, data) {
    return axiosInstance.put(`/api/users/${userId}`, data);
  },

  deleteUser(userId) {
    return axiosInstance.delete(`/api/users/${userId}`);
  }
};
