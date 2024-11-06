<template>
  <nav class="navbar navbar-expand-lg fixed-top custom-navbar">
    <div class="container">
      <a class="navbar-brand" href="#">
        <div class="brand-container">
          <i class="fas fa-hotel"></i>
          <span>Sheraton Hotel</span>
        </div>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a class="nav-link" href="#"><i class="fas fa-home"></i> Trang chủ</a>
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
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.custom-navbar {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 15px 0;
  transition: all 0.3s ease;
}

.navbar-brand {
  position: relative;
  padding: 0;
}

.brand-container {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 15px;
  border: 2px solid #1e3799;
  border-radius: 30px;
  transition: all 0.3s ease;
}

.brand-container:hover {
  background: linear-gradient(45deg, #1e3799, #4a69bd);
  border-color: transparent;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(30, 55, 153, 0.2);
}

.brand-container i {
  font-size: 1.8rem;
  color: #1e3799;
  transition: all 0.3s ease;
}

.brand-container:hover i {
  color: white;
}

.brand-container span {
  font-size: 1.4rem;
  font-weight: 600;
  color: #1e3799;
  transition: all 0.3s ease;
}

.brand-container:hover span {
  color: white;
}

.navbar-nav {
  gap: 10px;
}

.nav-link {
  color: #333 !important;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 8px 20px !important;
  border-radius: 25px;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link i {
  margin-right: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: #1e3799 !important;
  background: rgba(30, 55, 153, 0.1);
  transform: translateY(-2px);
}

.nav-link:hover i {
  transform: translateY(-2px);
  color: #1e3799;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: #1e3799;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-link:hover::after {
  width: 70%;
}

/* Scrolled state */
.navbar.scrolled {
  background: white;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
}

/* Mobile responsive */
@media (max-width: 991px) {
  .navbar-collapse {
    background: white;
    padding: 20px;
    border-radius: 10px;
    margin-top: 15px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }

  .nav-link {
    padding: 12px 20px !important;
  }

  .brand-container {
    padding: 6px 12px;
  }

  .brand-container span {
    font-size: 1.2rem;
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