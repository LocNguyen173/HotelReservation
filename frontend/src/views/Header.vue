<template>
  <nav class="navbar navbar-expand-lg fixed-top custom-navbar">
    <div class="container">
      <a class="navbar-brand" href="#">
        <div class="brand-container">
          <i class="fas fa-hotel"></i>
          <span>Sheraton</span>
        </div>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto align-items-center">
          <li class="nav-item">
            <a class="nav-link active" href="#"><i class="fas fa-home"></i> Trang chủ</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#"><i class="fas fa-bed"></i> Phòng</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#"><i class="fas fa-concierge-bell"></i> Dịch vụ</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#"><i class="fas fa-phone"></i> Liên hệ</a>
          </li>
          <li class="nav-item ms-lg-3">
            <a class="btn btn-book-nav" href="#">Đặt phòng</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.custom-navbar {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  padding: 20px 0;
  transition: all 0.3s ease;
  border: none;
}

.navbar.scrolled {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  padding: 15px 0;
}

.brand-container {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
}

.brand-container i {
  font-size: 2rem;
  color: #1e3799;
  transition: all 0.3s ease;
}

.brand-container span {
  font-size: 1.6rem;
  font-weight: 700;
  color: #1e3799;
  letter-spacing: 1px;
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