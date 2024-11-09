<template>
  <div class="login-container">
    <div class="login-box">
      <div class="company-logo">
        <!-- <img src="@/assets/logo.png" alt="Company Logo"> -->
        <h2>Sheraton Hotel</h2>
      </div>

      <div class="login-form">
        <h3>Đăng nhập vào tài khoản Quản trị</h3>
        
        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <input 
              type="text" 
              v-model="phone_number"
              placeholder="Số điện thoại"
              class="form-control"
              :class="{ 'is-invalid': errors.phone_number }"
              required
            >
            <span class="icon">
              <i class="bi bi-person"></i>
            </span>
            <div class="invalid-feedback">{{ errors.phone_number }}</div>
          </div>

          <div class="form-group">
            <input 
              type="password" 
              v-model="password"
              placeholder="Mật khẩu"
              class="form-control"
              :class="{ 'is-invalid': errors.password }"
              required
            >
            <span class="icon">
              <i class="bi bi-lock"></i>
            </span>
            <div class="invalid-feedback">{{ errors.password }}</div>
          </div>

          <div v-if="error" class="alert alert-danger">
            {{ error }}
          </div>

          <button 
            type="submit" 
            class="btn btn-primary login-btn"
            :disabled="loading"
          >
            {{ loading ? 'Đang đăng nhập...' : 'ĐĂNG NHẬP' }}
          </button>
        </form>

        <div class="login-footer">
          <p>Quên mật khẩu? <a href="#" class="text-purple">Lấy lại mật khẩu.</a></p>
          <div class="terms">
            <a href="#">Điều khoản sử dụng</a>
            <a href="#">Chính sách bảo mật</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axiosInstance from '@/shared/utils/axios'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'AdminLogin',
  setup() {
    const router = useRouter()
    const phone_number = ref('')
    const password = ref('')
    const loading = ref(false)
    const error = ref(null)
    const errors = ref({})

    const handleLogin = async () => {
      try {
        loading.value = true
        error.value = null
        errors.value = {}

        const response = await axiosInstance.post('/api/users/login', {
          phone_number: phone_number.value,
          password: password.value
        })

        const { token, user_id, role_name, full_name } = response.data

        // Kiểm tra xem có phải admin không
        if (role_name !== 'Admin') {
          error.value = 'Bạn không có quyền truy cập vào trang admin'
          return
        }

        // Lưu token
        localStorage.setItem('token', token)
        localStorage.setItem('user_id', user_id)
        localStorage.setItem('role_name', role_name)
        localStorage.setItem('full_name', full_name)
        
        // Chuyển hướng đến trang admin dashboard
        router.push('/admin/')
      } catch (err) {
        if (err.response?.status === 401) {
          error.value = 'Số điện thoại hoặc mật khẩu không đúng'
        } else {
          error.value = 'Có lỗi xảy ra, vui lòng thử lại sau'
        }
        console.error('Login error:', err)
      } finally {
        loading.value = false
      }
    }

    return {
      phone_number,
      password,
      loading,
      error,
      errors,
      handleLogin
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #8e44ad 0%, #3498db 100%);
  padding: 20px;
}

.login-box {
  background: white;
  border-radius: 20px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 500px;
  padding: 40px;
}

.company-logo {
  text-align: center;
  margin-bottom: 30px;
}

.company-logo img {
  height: 50px;
  margin-bottom: 10px;
}

.company-logo h2 {
  color: #333;
  font-size: 24px;
  margin: 0;
}

.login-form h3 {
  color: #333;
  text-align: center;
  margin-bottom: 30px;
  font-size: 20px;
}

.form-group {
  position: relative;
  margin-bottom: 20px;
}

.form-control {
  padding: 12px 40px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.icon {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
}

.login-btn {
  width: 100%;
  padding: 12px;
  background: #8e44ad;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  margin-top: 20px;
}

.login-btn:hover {
  background: #7d3c98;
}

.login-footer {
  text-align: center;
  margin-top: 30px;
}

.text-purple {
  color: #8e44ad;
  text-decoration: none;
}

.terms {
  margin-top: 20px;
}

.terms a {
  color: #666;
  text-decoration: none;
  margin: 0 10px;
  font-size: 14px;
}

.invalid-feedback {
  color: #dc3545;
  font-size: 14px;
  margin-top: 5px;
}

.alert {
  margin-top: 20px;
}
</style>