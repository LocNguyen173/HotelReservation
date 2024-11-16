<template>
  <div class="auth-container">
    <div class="auth-wrapper">
      <div class="auth-card">
        <div class="auth-header">
          <h2>Đăng Nhập</h2>
          <p>Chào mừng quý khách trở lại với Sheraton Hotel</p>
        </div>

        <form
          @submit.prevent="handleLogin"
          class="auth-form"
        >
          <div class="form-group">
            <label><i class="fas fa-phone"></i> Số điện thoại</label>
            <input
              type="tel"
              v-model="phone"
              class="form-control"
              placeholder="Số điện thoại của bạn"
              required
            />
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
              />
              <i
                :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                @click="showPassword = !showPassword"
              ></i>
            </div>
          </div>

          <button
            type="submit"
            class="btn-submit"
          >
            <i class="fas fa-sign-in-alt"></i> Đăng nhập
          </button>
        </form>

        <div class="social-login">
          <div class="divider">
            <span>Hoặc đăng nhập với</span>
          </div>
          <div class="social-buttons">
            <button
              class="btn-social google"
              @click.prevent="handleGoogleLogin"
            >
              <i class="fab fa-google"></i>
            </button>
            <button class="btn-social facebook">
              <i class="fab fa-facebook-f"></i>
            </button>
          </div>
        </div>

        <div class="auth-footer">
          <p>
            Chưa có tài khoản?
            <router-link to="/register">Đăng ký ngay</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axiosInstance from '@/shared/utils/axios';

export default {
  name: 'Login',
  data() {
    return {
      phone: '',
      password: '',
      showPassword: false,
      error: null
    };
  },
  methods: {
    validatePhoneNumber(phone) {
      const phoneRegex = /(0[3|5|7|8|9])+([0-9]{8})\b/;
      return phoneRegex.test(phone);
    },
    async handleLogin() {
      try {
        if (!this.phone || !this.password) {
          alert('Vui lòng nhập đầy đủ thông tin');
          return;
        }

        if (!this.validatePhoneNumber(this.phone)) {
          alert('Số điện thoại không hợp lệ');
          return;
        }

        const response = await axiosInstance.post('/api/users/login', {
          phone_number: this.phone,
          password: this.password
        });

        if (response.data) {
          localStorage.setItem('token', response.data.token);
          const fullName = response.data.full_name || 'Khách hàng';
          const lastName = fullName.split(' ').pop();
          localStorage.setItem('userFullName', lastName);
          
          // Kiểm tra URL chuyển hướng đã lưu
          const redirectUrl = localStorage.getItem('redirectAfterLogin');
          
          // Emit event login thành công
          this.$emitter.emit('login-success', lastName);
          
          if (redirectUrl) {
            // Xóa URL đã lưu
            localStorage.removeItem('redirectAfterLogin');
            // Chuyển hướng về trang đặt phòng
            this.$router.push(redirectUrl);
          } else {
            // Nếu không có URL chuyển hướng, về trang chủ
            this.$router.push('/').then(() => {
              window.location.reload();
            });
          }
          
          alert('Đăng nhập thành công! Chào mừng ' + lastName);
        }
      } catch (error) {
        console.error('Lỗi đăng nhập:', error);
        alert(error.response?.data?.message || 'Có lỗi xảy ra khi đăng nhập');
      }
    },
    handleGoogleLogin() {
      const width = 500;
      const height = 600;
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;

      const googleAuthUrl = 'http://localhost:3000/api/auth/google';

      // Mở popup window
      const popup = window.open(
        googleAuthUrl,
        'GoogleLogin',
        `width=${width},height=${height},left=${left},top=${top}`
      );

      // Lắng nghe message từ popup window
      window.addEventListener('message', (event) => {
        if (event.origin !== 'http://localhost:3000') return; // Đảm bảo nguồn message

        if (event.data.type === 'google-auth-success') {
          const { token } = event.data;
          // Xử lý token và đăng nhập
          this.handleGoogleAuthSuccess(token);
          popup.close();
        }
      });
    },
    async handleGoogleAuthSuccess(token) {
      try {
        localStorage.setItem('token', token);

        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const tokenData = JSON.parse(window.atob(base64));

        const fullName = tokenData.full_name || 'Khách';
        const lastName = fullName.split(' ').pop();
        const avatarUrl = tokenData.avatar_url;

        localStorage.setItem('userFullName', lastName);
        localStorage.setItem('userAvatar', avatarUrl);
        this.$emitter.emit('login-success', { name: lastName, avatar: avatarUrl });

        // Kiểm tra URL chuyển hướng
        const redirectUrl = localStorage.getItem('redirectAfterLogin');
        
        if (redirectUrl) {
          localStorage.removeItem('redirectAfterLogin');
          this.$router.push(redirectUrl);
        } else {
          this.$router.push('/');
        }

        alert('Đăng nhập Google thành công!');
      } catch (error) {
        console.error('Lỗi xử lý đăng nhập:', error);
        alert('Đăng nhập thất bại: ' + error.message);
      }
    }
  }
};
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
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
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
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
  box-shadow: 0 0 0 3px rgba(30, 55, 153, 0.1);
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
  box-shadow: 0 10px 20px rgba(30, 55, 153, 0.2);
}

.social-login {
  margin-top: 2rem;
  text-align: center;
}

.divider {
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #ddd;
}

.divider span {
  padding: 0 1rem;
  color: #666;
  font-size: 0.9rem;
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
  background: #db4437;
}

.facebook {
  background: #4267b2;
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
