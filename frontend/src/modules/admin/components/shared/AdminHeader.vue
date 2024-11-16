<template>
  <header class="admin-header">
    <div class="mobile-menu-toggle" @click="$emit('toggle-mobile-menu')">
      <i class="fas fa-bars"></i>
    </div>

    <div class="header-left">
      <div class="hotel-name">
        <span class="hotel-text">Sheraton</span>
        <span class="highlight">Hotel</span>
      </div>
  
    </div>

    <div class="header-right">
      <div class="header-icons">
        <!-- Biểu tượng người dùng -->
        <router-link to="/admin/edit-profile" class="icon-item" data-tooltip="Thông tin tài khoản" style="text-decoration: none">
          <i class="fas fa-user"></i>
        </router-link>
        
        <!-- Biểu tượng giao diện tối -->
        <div class="icon-item" 
             :data-tooltip="isDarkMode ? 'Giao diện sáng' : 'Giao diện tối'"
             @click="toggleDarkMode">
          <i :class="['fas', isDarkMode ? 'fa-sun' : 'fa-moon']"></i>
        </div>
        <!-- Nút đăng xuất -->
        <div class="icon-item" data-tooltip="Đăng xuất">
          <i class="fas fa-sign-out-alt" @click="handleLogout"></i>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AdminHeader',
  data() {
    return {
      searchQuery: '',
      // notificationCount: 3,
      isDarkMode: false
    }
  },
  methods: {
    async handleLogout() {
      try {
        // 1. Xóa token và thông tin admin từ localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('userFullName');
        localStorage.removeItem('userAvatar');
        localStorage.removeItem('darkMode');

        // 2. Emit event để các component khác cập nhật
        this.$emitter.emit('admin-logged-out');

        // 3. Chuyển về trang login
        await this.$router.push('/admin/login');

      } catch (error) {
        console.error('Lỗi đăng xuất:', error);
        // Đảm bảo xóa token ngay cả khi có lỗi
        localStorage.clear();
        this.$router.push('/admin/login');
      }
    },
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode;
      document.documentElement.classList.toggle('dark-mode');
      // Lưu trạng thái vào localStorage để giữ nguyên sau khi refresh
      localStorage.setItem('darkMode', this.isDarkMode);
    }
  },
  mounted() {
    // Khôi phục trạng thái dark mode khi component được tạo
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    this.isDarkMode = savedDarkMode;
    if (savedDarkMode) {
      document.documentElement.classList.add('dark-mode');
    }
  }
}
</script>

<style scoped>
.admin-header {
  position: fixed;
  top: 0;
  right: 0;
  left: 250px;
  height: 60px;
  background: var(--bg-secondary);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 2px 4px var(--shadow-light);
  z-index: 100;
}

.hotel-name {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 28px;
  font-weight: bold;
}

.hotel-text {
  color: #ffd700 !important;
}

.highlight {
  color: #007bff !important;
}

.header-icons .icon-item {
  color: var(--text-primary);
  background: var(--bg-tertiary);
}

.header-icons .icon-item:hover {
  background: var(--hover-bg);
}

.header-left {
  flex: 1;
}

.search-box {
  position: relative;
  max-width: 400px;
}

.search-box input {
  width: 100%;
  padding: 8px 35px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
}

.search-box i {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
}

.header-right {
  display: flex;
  align-items: center;
}

.header-icons {
  display: flex;
  gap: 20px;
}

.icon-item {
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  color: var(--text-primary);
}

.icon-item:hover {
  background-color: var(--hover-bg);
}

.icon-item i {
  font-size: 18px;
}

.notification-icon {
  position: relative;
}

.notification-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #ff4444;
  color: white;
  font-size: 12px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-menu-toggle {
  display: none;
  padding: 10px;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 768px) {
  .admin-header {
    left: 0;
  }
  
  .search-box {
    max-width: 200px;
  }
  
  .header-icons {
    gap: 10px;
  }
  
  .icon-item {
    width: 35px;
    height: 35px;
  }
}

/* Tablet */
@media (max-width: 1024px) {
  .admin-header {
    left: 0;
  }
  
  .mobile-menu-toggle {
    display: block;
  }
  
  .search-box {
    max-width: 300px;
  }
}

.icon-item {
  position: relative;
}

.icon-item[data-tooltip] {
  position: relative;
}

.icon-item[data-tooltip]::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: -35px;
  left: 50%;
  transform: translateX(-50%);
  padding: 6px 12px;
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  font-size: 12px;
  border-radius: 4px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease-in-out;
}

.icon-item[data-tooltip]::before {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  border-width: 5px;
  border-style: solid;
  border-color: transparent transparent rgba(0, 0, 0, 0.8) transparent;
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease-in-out;
}

.icon-item[data-tooltip]:hover::after,
.icon-item[data-tooltip]:hover::before {
  opacity: 1;
  visibility: visible;
}

/* .neon-text {
  position: relative;
  overflow: hidden;
}
.neon-text::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.8),
    transparent
  );
  animation: neon-slide 3s infinite;
}
@keyframes neon-slide {
  0% {
    left: -100%;
  }
  50% {
    left: 100%;
  }
  100% {
    left: 100%;
  }
} */

/* Thêm hiệu ứng hover cho icons */
.icon-item:hover i {
  transform: scale(1.1);
}

/* Điều chỉnh màu icon trong dark mode */
:root.dark-mode .icon-item {
  color: var(--text-primary);
}

:root.dark-mode .icon-item:hover {
  background-color: var(--hover-bg-dark);
}

.hotel-name:hover .hotel-text {
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.hotel-name:hover .highlight {
  text-shadow: 0 0 10px rgba(0, 123, 255, 0.5);
}
</style>