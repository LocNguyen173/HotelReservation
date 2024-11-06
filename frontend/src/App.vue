<template>
  <div id="app">
    <Header />
    <main>
      <router-view></router-view>
    </main>

    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section about">
          <h3>Về Sheraton Hotel</h3>
          <p>Tự hào là khách sạn 5 sao với dịch vụ đẳng cấp quốc tế tại thành phố Cần Thơ.</p>
        </div>

        <div class="footer-section contact">
          <h3>Liên Hệ</h3>
          <div class="contact-info">
            <span><i class="fas fa-map-marker-alt"></i> 95, Mậu Thân, P. An Hòa, Q. Ninh Kiều, TP. Cần Thơ</span>
            <span><i class="fas fa-phone"></i> 0706871283</span>
            <span><i class="fas fa-envelope"></i> vthuan.dev@gmail.com</span>
          </div>
        </div>

        <div class="footer-section social">
          <h3>Theo Dõi</h3>
          <div class="social-links">
            <a href="https://www.facebook.com/vthuan.dev"><i class="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/vthuan.dev"><i class="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import Header from './views/Header.vue'

export default {
  name: 'App',
  components: {
    Header
  },
  data() {
    return {
      isLoggedIn: false
    }
  },
  created() {
    this.isLoggedIn = !!localStorage.getItem('token')
  },
  methods: {
    loginWithGoogle() {
      window.location.href = 'http://localhost:3000/api/auth/google'
    },
    logout() {
      localStorage.removeItem('token')
      this.isLoggedIn = false
      this.$router.push('/')
    }
  }
}
</script>

<style>
main {
  padding: 0;
}

.footer {
  background: linear-gradient(to right, #1a237e, #0d47a1);
  color: #fff;
  padding: 2rem 0;
  font-family: 'Arial', sans-serif;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 2fr 2fr 1fr;
  gap: 2rem;
}

.footer-section h3 {
  color: #fff;
  font-size: 1.1rem;
  margin-bottom: 1rem;
  font-weight: 600;
  position: relative;
  padding-bottom: 0.5rem;
}

.footer-section h3::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 40px;
  height: 2px;
  background: #64b5f6;
}

.footer-section p {
  line-height: 1.5;
  color: #e3f2fd;
  font-size: 0.9rem;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.contact-info span {
  display: flex;
  align-items: center;
  color: #e3f2fd;
  font-size: 0.9rem;
}

.contact-info i {
  margin-right: 10px;
  color: #64b5f6;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-links a {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  transition: all 0.3s ease;
}

.social-links a:hover {
  background: #64b5f6;
  transform: translateY(-3px);
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    text-align: center;
  }

  .footer-section h3::after {
    left: 50%;
    transform: translateX(-50%);
  }

  .contact-info {
    align-items: center;
  }

  .social-links {
    justify-content: center;
  }
}
</style>