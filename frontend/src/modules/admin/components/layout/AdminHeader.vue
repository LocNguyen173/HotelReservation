<template>
  <header class="admin-header">
    <div class="mobile-menu-toggle" @click="$emit('toggle-mobile-menu')">
      <i class="fas fa-bars"></i>
    </div>

    <div class="header-left">
      <div class="search-box">
        <i class="fas fa-search"></i>
        <input type="text" placeholder="Tìm kiếm..." v-model="searchQuery">
      </div>
    </div>

    <div class="header-right">
      <div class="header-icons">
        <!-- Biểu tượng người dùng -->
        <div class="icon-item">
          <i class="fas fa-user"></i>
        </div>
        
        <!-- Biểu tượng thông báo -->
        <div class="icon-item notification-icon">
          <i class="fas fa-bell"></i>
          <span class="notification-badge" v-if="notificationCount">{{ notificationCount }}</span>
        </div>
        
        <!-- Nút đăng xuất -->
        <div class="icon-item">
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
      notificationCount: 3
    }
  },
  methods: {
    handleLogout() {
      // Xử lý đăng xuất
      this.$router.push('/admin/login');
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
  background: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  z-index: 1001;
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
  transition: background-color 0.3s;
}

.icon-item:hover {
  background-color: #f5f5f5;
}

.icon-item i {
  font-size: 18px;
  color: #666;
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
</style>