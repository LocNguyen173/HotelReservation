<template>
  <nav class="navbar navbar-expand-lg fixed-top custom-navbar">
    <div class="container">
      <router-link
        class="navbar-brand"
        to="/"
      >
        <div class="brand-container">
          <span class="logo-text">SHERATON</span>
        </div>
      </router-link>
      <button
        class="navbar-toggler"
        type="button"
        @click="toggleNavbar"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div
        class="collapse navbar-collapse"
        id="navbarNav"
      >
        <ul class="navbar-nav ms-auto align-items-center">
          <li class="nav-item">
            <router-link
              class="nav-link"
              to="/"
              active-class="active"
            >
              <i class="fas fa-home"></i> Trang chủ
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="nav-link"
              to="/rooms"
              active-class="active"
            >
              <i class="fas fa-bed"></i> Phòng
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="nav-link"
              to="/services"
              active-class="active"
            >
              <i class="fas fa-concierge-bell"></i> Dịch vụ
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="nav-link"
              to="/contact"
              active-class="active"
            >
              <i class="fas fa-phone"></i> Liên hệ
            </router-link>
          </li>
          <li class="nav-item ms-lg-3">
            <router-link
              class="btn btn-book-nav"
              to="/booking"
            >
              Đặt phòng
            </router-link>
          </li>
          <li class="nav-item ms-lg-3 auth-buttons">
            <div class="d-flex align-items-center">
              <router-link
                v-if="!isLoggedIn"
                to="/login"
                class="btn btn-login me-2"
              >
                <i class="fas fa-user me-2"></i>Đăng nhập
              </router-link>

              <!-- User dropdown khi đã đăng nhập -->
              <div
                v-else
                class="user-dropdown dropdown"
              >
                <button
                  class="btn btn-user dropdown-toggle"
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div class="user-avatar">
                    <img
                      :src="userAvatar"
                      alt="User Avatar"
                    />
                  </div>
                  <span class="user-name">Xin chào, {{ userName }}</span>
                </button>
                <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                  <li>
                    <router-link
                      class="dropdown-item"
                      to="/profile"
                    >
                      <i class="fas fa-user-circle me-2"></i>Hồ sơ
                    </router-link>
                  </li>
                  <li>
                    <router-link
                      class="dropdown-item"
                      to="/bookings"
                    >
                      <i class="fas fa-receipt me-2"></i>Đơn đặt phòng
                    </router-link>
                  </li>
                  <li><hr class="dropdown-divider" /></li>
                  <li>
                    <a
                      class="dropdown-item text-danger"
                      href="#"
                      @click.prevent="handleLogout"
                    >
                      <i class="fas fa-sign-out-alt me-2"></i>Đăng xuất
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Import font Bodoni */
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@700&display=swap');

.custom-navbar {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(5px);
  padding: 8px 0;
  transition: all 0.3s ease;
}

.brand-container {
  display: flex;
  align-items: center;
}

.logo-text {
  font-family: 'Bodoni Moda', serif;
  font-weight: 700;
  font-size: 1.8rem;
  letter-spacing: 3px;
  color: #1e3799;
  text-transform: uppercase;
  /* Thêm text-shadow để tạo hiệu ứng 3D nhẹ */
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
}

.nav-link {
  color: #333 !important;
  font-weight: 500;
  padding: 8px 16px !important;
  margin: 0 5px;
  transition: all 0.3s ease;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
}

.nav-link i {
  font-size: 0.9rem;
  margin-right: 6px;
  opacity: 0.8;
}

.nav-link:hover,
.nav-link.active {
  color: #1e3799 !important;
  transform: translateY(-1px);
}

.btn-book-nav {
  background: linear-gradient(45deg, #1e3799, #4a69bd);
  color: white;
  padding: 10px 24px;
  border-radius: 30px;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  border: none;
}

.btn-book-nav:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(30, 55, 153, 0.3);
  color: white;
}

.btn-login {
  background: transparent;
  color: #1e3799;
  border: 2px solid #1e3799;
  padding: 8px 20px;
  border-radius: 30px;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
}

.btn-login:hover {
  background: #1e3799;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(30, 55, 153, 0.2);
}

.user-dropdown {
  position: relative;
}

.btn-user {
  display: flex;
  align-items: center;
  background: transparent;
  border: none;
  padding: 8px 16px;
  border-radius: 30px;
  transition: all 0.3s ease;
}

.btn-user:hover {
  background: rgba(30, 55, 153, 0.05);
}

.user-avatar {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 10px;
  border: 2px solid #1e3799;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-name {
  font-weight: 600;
  color: #1e3799;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dropdown-menu {
  padding: 0.5rem;
  border: none;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-top: 10px;
  min-width: 200px;
  animation: fadeInDown 0.3s ease;
}

.dropdown-item {
  padding: 0.7rem 1rem;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.dropdown-item:hover {
  background: rgba(30, 55, 153, 0.05);
  transform: translateX(5px);
}

.dropdown-item i {
  width: 20px;
  text-align: center;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 991px) {
  .navbar-collapse {
    background: white;
    padding: 20px;
    border-radius: 15px;
    margin-top: 15px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  }

  .nav-link {
    padding: 12px 20px !important;
    border-radius: 8px;
  }

  .nav-link:hover {
    background: rgba(30, 55, 153, 0.08);
  }

  .btn-book-nav {
    width: 100%;
    margin-top: 10px;
    text-align: center;
  }

  .auth-buttons {
    margin-top: 10px;
  }

  .btn-login {
    width: 100%;
    text-align: center;
  }

  .user-dropdown {
    width: 100%;
  }

  .btn-user {
    width: 100%;
    justify-content: center;
  }
}
</style>

<script>
import axiosInstance from '@/shared/utils/axios';

export default {
  name: 'Header',
  data() {
    return {
      isLoggedIn: false,
      userName: 'Khách hàng',
      userAvatar: '/images/avt/avt.png',
      navbarCollapsed: true
    };
  },
  created() {
    this.checkAuthStatus();
    this.$emitter.on('login-success', (data) => {
      this.isLoggedIn = true;
      this.userName = data.name;
      this.userAvatar = data.avatar || '/images/avt/avt.png';
    });
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', this.closeNavbar);
    });
  },
  beforeDestroy() {
    this.$emitter.off('login-success');
    window.removeEventListener('scroll', this.handleScroll);
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.removeEventListener('click', this.closeNavbar);
    });
  },
  methods: {
    checkAuthStatus() {
      const token = localStorage.getItem('token');
      const userFullName = localStorage.getItem('userFullName');
      const userAvatar = localStorage.getItem('userAvatar');
      if (token && userFullName) {
        this.isLoggedIn = true;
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
        // Xóa token và thông tin user khỏi localStorage trước
        localStorage.removeItem('token');
        localStorage.removeItem('userFullName');
        localStorage.removeItem('userAvatar');

        // Cập nhật state
        this.isLoggedIn = false;
        this.userName = 'Khách hàng';
        this.userAvatar = '/images/avt/avt.png';

        try {
          // Gọi API logout
          await axiosInstance.get('/api/auth/google/logout');

          // Revoke Google token nếu có
          const googleUser = gapi?.auth2?.getAuthInstance()?.currentUser?.get();
          if (googleUser) {
            await googleUser.disconnect();
          }
        } catch (error) {
          console.error('Lỗi khi gọi API logout:', error);
        }

        // Load Google API nếu chưa load
        if (!window.gapi) {
          await new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://apis.google.com/js/platform.js';
            script.onload = resolve;
            document.head.appendChild(script);
          });
        }

        // Initialize Google Auth
        await new Promise((resolve) => {
          window.gapi.load('auth2', async () => {
            if (!window.gapi.auth2.getAuthInstance()) {
              await window.gapi.auth2.init({
                client_id: process.env.VUE_APP_GOOGLE_CLIENT_ID
              });
            }
            resolve();
          });
        });

        // Sign out from Google
        const auth2 = window.gapi.auth2.getAuthInstance();
        if (auth2) {
          await auth2.signOut();
        }

        // Chuyển về trang chủ
        this.$router.push('/');
        alert('Đã đăng xuất thành công');
      } catch (error) {
        console.error('Lỗi đăng xuất:', error);

        // Đảm bảo user vẫn được đăng xuất locally
        localStorage.removeItem('token');
        localStorage.removeItem('userFullName');
        localStorage.removeItem('userAvatar');

        this.isLoggedIn = false;
        this.userName = 'Khách hàng';
        this.userAvatar = '/images/avt/avt.png';

        this.$router.push('/');
        alert('Đã đăng xuất');
      }
    },
    toggleNavbar() {
      const navbarCollapse = document.getElementById('navbarNav');
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.toggle();
    },
    closeNavbar() {
      const navbarCollapse = document.getElementById('navbarNav');
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    }
  }
};
</script>
