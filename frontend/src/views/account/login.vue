<template>
    <div class="auth-container">
      <div class="auth-wrapper">
        <div class="auth-card">
          <div class="auth-header">
            <h2>Đăng Nhập</h2>
            <p>Chào mừng quý khách trở lại với Sheraton Hotel</p>
          </div>
  
          <form @submit.prevent="handleLogin" class="auth-form">
            <div class="form-group">
              <label><i class="fas fa-envelope"></i> Email</label>
              <input 
                type="email" 
                v-model="email"
                class="form-control" 
                placeholder="Email của bạn"
                required
              >
            </div>
  
            <div class="form-group">
              <label><i class="fas fa-lock"></i> Mật khẩu</label>
              <div class="password-input">
                <input 
                  :type="showPassword ? 'text' : 'password'"
                  v-model="password"
                  class="form-control" 
                  placeholder="Mật khẩu của bạn"
                  required
                >
                <i 
                  :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                  @click="showPassword = !showPassword"
                ></i>
              </div>
            </div>
  
            <div class="form-options">
              <label class="remember-me">
                <input type="checkbox" v-model="rememberMe">
                <span>Ghi nhớ đăng nhập</span>
              </label>
              <router-link to="/account/forgot-password" class="forgot-password">
                Quên mật khẩu?
              </router-link>
            </div>
  
            <button type="submit" class="btn-submit">
              <i class="fas fa-sign-in-alt"></i> Đăng nhập
            </button>
          </form>
  
          <div class="social-login">
            <p>Hoặc đăng nhập với</p>
            <div class="social-buttons">
              <button class="btn-social google">
                <i class="fab fa-google"></i>
              </button>
              <button class="btn-social facebook">
                <i class="fab fa-facebook-f"></i>
              </button>
            </div>
          </div>
  
          <div class="auth-footer">
            <p>Chưa có tài khoản? 
              <router-link to="/register">Đăng ký ngay</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Login',
    data() {
      return {
        email: '',
        password: '',
        rememberMe: false,
        showPassword: false
      }
    },
    methods: {
      handleLogin() {
        // Xử lý đăng nhập
        console.log('Login attempt', {
          email: this.email,
          password: this.password,
          rememberMe: this.rememberMe
        });
      }
    }
  }
  </script>
  
  <style scoped>
  .auth-container {
    min-height: 100vh;
    background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
                url('/images/sheraton.png') center/cover no-repeat fixed;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 5rem 1rem 1rem 1rem;
    margin-top: 60px;
  }
  
  .auth-wrapper {
    width: 100%;
    max-width: 380px;
  }
  
  .auth-card {
    background: rgba(255, 255, 255, 0.97);
    backdrop-filter: blur(8px);
    padding: 2.5rem 2rem;
    border-radius: 15px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
  }
  
  .auth-header {
    text-align: center;
    margin-bottom: 1.8rem;
  }
  
  .auth-header h2 {
    font-size: 2rem;
    margin-bottom: 0.3rem;
  }
  
  .auth-header p {
    font-size: 0.9rem;
  }
  
  .form-group {
    margin-bottom: 1.2rem;
  }
  
  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: #333;
    font-weight: 500;
  }
  
  .form-group label i {
    color: #1e3799;
    margin-right: 0.5rem;
  }
  
  .form-control {
    width: 100%;
    padding: 0.7rem 1rem;
    border: 2px solid #e1e1e1;
    border-radius: 10px;
    transition: all 0.3s ease;
    font-size: 0.95rem;
  }
  
  .form-control:focus {
    border-color: #1e3799;
    box-shadow: 0 0 0 3px rgba(30,55,153,0.1);
  }
  
  .password-input {
    position: relative;
  }
  
  .password-input i {
    position: absolute;
    right: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #666;
    cursor: pointer;
    transition: color 0.3s ease;
  }
  
  .password-input i:hover {
    color: #1e3799;
  }
  
  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .remember-me {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #666;
    cursor: pointer;
  }
  
  .forgot-password {
    color: #1e3799;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
  }
  
  .forgot-password:hover {
    color: #0c2461;
  }
  
  .btn-submit {
    width: 100%;
    padding: 0.8rem;
    background: linear-gradient(45deg, #1e3799, #0c2461);
    color: white;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .btn-submit:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(30,55,153,0.2);
  }
  
  .social-login {
    text-align: center;
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid #eee;
  }
  
  .social-login p {
    color: #666;
    margin-bottom: 1rem;
  }
  
  .social-buttons {
    display: flex;
    justify-content: center;
    gap: 1rem;
  }
  
  .btn-social {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .btn-social:hover {
    transform: translateY(-2px);
  }
  
  .google {
    background: #DB4437;
  }
  
  .facebook {
    background: #4267B2;
  }
  
  .auth-footer {
    text-align: center;
    margin-top: 2rem;
  }
  
  .auth-footer p {
    color: #666;
  }
  
  .auth-footer a {
    color: #1e3799;
    font-weight: 600;
    text-decoration: none;
  }
  
  @media (max-width: 480px) {
    .auth-card {
      padding: 1.8rem 1.5rem;
    }
  }
  </style>