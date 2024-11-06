<template>
  <nav class="navbar navbar-expand-lg fixed-top custom-navbar">
    <div class="container">
      <router-link class="navbar-brand" to="/">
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
            <router-link class="nav-link" to="/" active-class="active">
              <i class="fas fa-home"></i> Trang chủ
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/rooms" active-class="active">
              <i class="fas fa-bed"></i> Phòng
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/services" active-class="active">
              <i class="fas fa-concierge-bell"></i> Dịch vụ
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/contact" active-class="active">
              <i class="fas fa-phone"></i> Liên hệ
            </router-link>
          </li>
          <li class="nav-item ms-lg-3">
            <router-link class="btn btn-book-nav" to="/booking">
              Đặt phòng
            </router-link>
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

.nav-link:hover, .nav-link.active {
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
}
</style>

<script>
export default {
  name: 'Header',
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    handleScroll() {
      const navbar = document.querySelector('.custom-navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }
};
</script>