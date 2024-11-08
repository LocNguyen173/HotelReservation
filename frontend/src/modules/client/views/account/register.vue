<template>
  <div class="auth-container">
    <div class="auth-wrapper">
      <div class="auth-card">
        <div class="auth-header">
          <h2>Đăng Ký</h2>
          <p>Tạo tài khoản để trải nghiệm dịch vụ tốt nhất</p>
        </div>

        <form
          @submit.prevent="handleRegister"
          class="auth-form"
        >
          <div class="form-row">
            <div class="form-group">
              <label><i class="fas fa-user"></i> Họ</label>
              <input
                type="text"
                v-model="firstName"
                class="form-control"
                placeholder="Họ của bạn"
                required
              />
            </div>
            <div class="form-group">
              <label><i class="fas fa-user"></i> Tên</label>
              <input
                type="text"
                v-model="lastName"
                class="form-control"
                placeholder="Tên của bạn"
                required
              />
            </div>
          </div>

          <div class="form-group">
            <label><i class="fas fa-envelope"></i> Email</label>
            <input
              type="email"
              v-model="email"
              class="form-control"
              placeholder="Email của bạn"
              required
            />
          </div>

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
            <label><i class="fas fa-map-marker-alt"></i> Địa chỉ</label>
            <input
              type="text"
              v-model="address"
              class="form-control"
              placeholder="Địa chỉ của bạn"
            />
          </div>

          <div class="form-group">
            <label><i class="fas fa-lock"></i> Mật khẩu</label>
            <div class="password-input">
              <input
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                class="form-control"
                placeholder="Tạo mật khẩu"
                required
              />
              <i
                :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                @click="showPassword = !showPassword"
              ></i>
            </div>
          </div>

          <div class="form-group">
            <label><i class="fas fa-lock"></i> Xác nhận mật khẩu</label>
            <div class="password-input">
              <input
                :type="showConfirmPassword ? 'text' : 'password'"
                v-model="confirmPassword"
                class="form-control"
                placeholder="Xác nhận mật khẩu"
                required
              />
              <i
                :class="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                @click="showConfirmPassword = !showConfirmPassword"
              ></i>
            </div>
          </div>

          <div class="form-check">
            <input
              type="checkbox"
              v-model="agreeTerms"
              required
            />
            <label>
              Tôi đồng ý với <a href="#">điều khoản</a> và <a href="#">chính sách bảo mật</a>
            </label>
          </div>

          <div
            v-if="error"
            class="alert alert-danger"
          >
            {{ error }}
          </div>

          <button
            type="submit"
            class="btn-submit"
            :disabled="loading"
          >
            <i
              class="fas fa-spinner fa-spin"
              v-if="loading"
            ></i>
            <span v-else><i class="fas fa-user-plus"></i> Đăng ký</span>
          </button>
        </form>

        <div class="social-login">
          <div class="divider">
            <span>Hoặc đăng ký với</span>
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
            Đã có tài khoản?
            <router-link to="/login">Đăng nhập</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axiosInstance from '@/shared/utils/axios';

export default {
  name: 'Register',
  data() {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      address: '',
      showPassword: false,
      showConfirmPassword: false,
      agreeTerms: false,
      loading: false,
      error: null
    };
  },
  methods: {
    validatePhoneNumber(phone) {
      const phoneRegex = /(0[3|5|7|8|9])+([0-9]{8})\b/;
      return phoneRegex.test(phone);
    },
    async handleRegister() {
      try {
        // Validate form
        if (!this.firstName || !this.lastName) {
          this.error = 'Vui lòng nhập đầy đủ họ tên';
          return;
        }

        if (!this.email) {
          this.error = 'Vui lòng nhập email';
          return;
        }

        if (!this.phone) {
          this.error = 'Vui lòng nhập số điện thoại';
          return;
        }

        if (!this.validatePhoneNumber(this.phone)) {
          this.error = 'Số điện thoại không hợp lệ';
          return;
        }

        if (!this.password) {
          this.error = 'Vui lòng nhập mật khẩu';
          return;
        }

        if (this.password !== this.confirmPassword) {
          this.error = 'Mật khẩu xác nhận không khớp';
          return;
        }

        if (!this.agreeTerms) {
          this.error = 'Vui lòng đồng ý với điều khoản và điều kiện';
          return;
        }

        this.loading = true;
        this.error = null;

        const userData = {
          full_name: `${this.firstName} ${this.lastName}`.trim(),
          email: this.email,
          phone_number: this.phone,
          password: this.password,
          role_type: 'Customer',
          address: this.address || null
        };

        const response = await axiosInstance.post('/api/users/create', userData);

        if (response.status === 201) {
          const lastName = userData.full_name.split(' ').pop(); // Lấy tên cuối cùng
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('userFullName', lastName);
          alert('Đăng ký thành công!');
          this.$router.push('/').then(() => {
            window.location.reload();
          });
          this.$emitter.emit('login-success', lastName);
        }
      } catch (error) {
        console.error('Lỗi đăng ký:', error);
        this.error = error.response?.data?.message || 'Có lỗi xảy ra khi đăng ký';
        alert(this.error);
      } finally {
        this.loading = false;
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
        if (event.origin !== 'http://localhost:3000') return; // Kiểm tra nguồn message

        if (event.data.type === 'google-auth-success') {
          const { token } = event.data;
          this.handleGoogleAuthSuccess(token);
          popup.close();
        } else if (event.data.type === 'google-auth-error') {
          console.error('Lỗi đăng nhập Google:', event.data.error);
          alert('Đăng nhập thất bại: ' + event.data.error);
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

        alert('Đăng nhập Google thành công!');
        this.$router.push('/');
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
  max-width: 420px;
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

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-control {
  padding: 0.7rem 1rem;
  font-size: 0.95rem;
}

.form-check {
  margin: 1rem 0;
  font-size: 0.85rem;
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

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.alert {
  padding: 0.75rem 1.25rem;
  margin-bottom: 1rem;
  border: 1px solid transparent;
  border-radius: 0.25rem;
}

.alert-danger {
  color: #721c24;
  background-color: #f8d7da;
  border-color: #f5c6cb;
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

.social-login {
  margin-top: 2rem;
}

.divider {
  position: relative;
  text-align: center;
  margin: 1.5rem 0;
}

.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: calc(50% - 70px);
  height: 1px;
  background-color: #e0e0e0;
}

.divider::before {
  left: 0;
}

.divider::after {
  right: 0;
}

.divider span {
  background-color: white;
  padding: 0 1rem;
  color: #666;
  font-size: 0.9rem;
}

.social-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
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

.auth-footer a:hover {
  text-decoration: underline;
}

/* Responsive Design */
@media (max-width: 768px) {
  .auth-card {
    padding: 2rem;
  }

  .auth-header h2 {
    font-size: 2rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .auth-wrapper {
    padding: 0 0.5rem;
  }

  .auth-card {
    padding: 1.8rem 1.5rem;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
}

@media (max-width: 768px) {
  .auth-container {
    padding-top: 4rem;
  }
}

@media (max-width: 480px) {
  .auth-container {
    padding-top: 3.5rem;
  }
}

.password-input {
  position: relative;
}

.password-input input {
  width: 100%;
  padding: 0.7rem 1rem;
  padding-right: 2.5rem;
  border: 2px solid #e1e1e1;
  border-radius: 10px;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.password-input i {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
  cursor: pointer;
  transition: color 0.3s ease;
  z-index: 1;
}

.password-input i:hover {
  color: #1e3799;
}

.form-control:focus {
  border-color: #1e3799;
  box-shadow: 0 0 0 3px rgba(30, 55, 153, 0.1);
  outline: none;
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

/* Animation cho icon loading */
.fa-spin {
  animation: fa-spin 2s infinite linear;
}

@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
