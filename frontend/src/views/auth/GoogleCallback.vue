<template>
    <div class="loading-container">
      <div class="spinner"></div>
      <p>Đang xử lý đăng nhập...</p>
    </div>
  </template>
  
  <script>
  export default {
    name: 'GoogleCallback',
    async created() {
      try {
        console.log('URL search params:', window.location.search);
        const token = new URLSearchParams(window.location.search).get('token');
        console.log('Received token:', token);
        
        if (!token) {
          throw new Error('Token không tồn tại');
        }

        localStorage.setItem('token', token);
        
        try {
          const base64Url = token.split('.')[1];
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const tokenData = JSON.parse(window.atob(base64));
          console.log('Decoded token data:', tokenData);
          
          const fullName = tokenData.full_name || 'Khách';
          const lastName = fullName.split(' ').pop();
          const avatarUrl = tokenData.avatar_url;
          
          localStorage.setItem('userFullName', lastName);
          localStorage.setItem('userAvatar', avatarUrl);
          this.$emitter.emit('login-success', { name: lastName, avatar: avatarUrl });
          
          alert('Đăng nhập Google thành công!');
          this.$router.push('/');
        } catch (decodeError) {
          console.error('Lỗi giải mã token:', decodeError);
          throw new Error('Token không hợp lệ');
        }
      } catch (error) {
        console.error('Lỗi xử lý callback:', error);
        alert('Đăng nhập thất bại: ' + error.message);
        this.$router.push('/login');
      }
    }
  }
  </script>
  
  <style scoped>
  .loading-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  
  .spinner {
    width: 50px;
    height: 50px;
    border: 5px solid #f3f3f3;
    border-top: 5px solid #1e3799;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  </style>