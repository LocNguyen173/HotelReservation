<template>
    <nav class="navbar navbar-expand-lg fixed-top custom-navbar">
      <div class="container">
        <router-link class="navbar-brand" to="/admin">
          <div class="brand-container">
            <span class="logo-text">SHERATON</span>
          </div>
        </router-link>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto align-items-center">
            <li class="nav-item">
              <router-link class="nav-link" to="/admin" active-class="active">
                <i class="fas fa-home"></i> Trang chủ
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/admin/rooms" active-class="active">
                <i class="fas fa-bed"></i> Phòng
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/admin/room-types" active-class="active">
                <i class="fas fa-door-open"></i> Loại phòng
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/admin/users" active-class="active">
                <i class="fas fa-users"></i> Người dùng
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/admin/bookings" active-class="active">
                <i class="fas fa-calendar-check"></i> Đặt phòng
              </router-link>
            </li>
            <li class="nav-item ms-lg-3">
              <div class="user-dropdown">
                <button class="btn btn-user dropdown-toggle" data-bs-toggle="dropdown">
                  <div class="user-avatar">
                    <img :src="userAvatar" alt="Admin Avatar">
                  </div>
                  <span class="user-name">{{ userName }}</span>
                </button>
                <ul class="dropdown-menu dropdown-menu-end">
                  <li>
                    <router-link class="dropdown-item" to="/admin/profile">
                      <i class="fas fa-user-circle me-2"></i>Hồ sơ
                    </router-link>
                  </li>
                  <li><hr class="dropdown-divider"></li>
                  <li>
                    <a class="dropdown-item text-danger" href="#" @click.prevent="handleLogout">
                      <i class="fas fa-sign-out-alt me-2"></i>Đăng xuất
                    </a>
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </template>
  
  <script>
  import axiosInstance from '@/shared/utils/axios';
  
  export default {
    name: 'AdminHeader',
    data() {
      return {
        userName: 'Admin',
        userAvatar: '/images/avt/avt.png'
      }
    },
    created() {
      this.checkAuthStatus();
    },
    mounted() {
      window.addEventListener('scroll', this.handleScroll);
    },
    beforeDestroy() {
      window.removeEventListener('scroll', this.handleScroll);
    },
    methods: {
      checkAuthStatus() {
        const userFullName = localStorage.getItem('adminFullName');
        const userAvatar = localStorage.getItem('adminAvatar');
        if (userFullName) {
          this.userName = userFullName;
          this.userAvatar = userAvatar || '/images/avt/avt.png';
        }
      },
      handleScroll() {
        const navbar = document.querySelector('.custom-navbar');
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      },
      async handleLogout() {
        try {
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminFullName');
          localStorage.removeItem('adminAvatar');
          
          await axiosInstance.post('/api/admin/logout');
          
          this.$router.push('/admin/login');
          alert('Đã đăng xuất thành công');
        } catch (error) {
          console.error('Lỗi đăng xuất:', error);
          this.$router.push('/admin/login');
        }
      }
    }
  };
  </script>