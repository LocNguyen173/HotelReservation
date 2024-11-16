<template>
  <div class="admin-sidebar" :class="{
    'collapsed': isCollapsed,
    'mobile': isMobile,
    'mobile-open': isMobileOpen
  }">
    <div class="sidebar-content">
      <div class="admin-profile">
        <div class="admin-avatar">
          <img :src="userAvatar" alt="Admin Avatar">
        </div>
        <div class="admin-details">
          <h6>{{ roleName }}</h6>
          <small>{{ fullName }}</small>
        </div>
      </div>

      <nav class="sidebar-nav">
        <ul>
          <li>
            <router-link to="/admin" class="nav-link">
              <i class="fas fa-tachometer-alt"></i>
              <span v-if="!isCollapsed">Dashboard</span>
            </router-link>
          </li>
          <li>
            <router-link to="/admin/rooms" class="nav-link">
              <i class="fas fa-bed"></i>
              <span v-if="!isCollapsed">Quản lý Phòng</span>
            </router-link>
          </li>
          <li>
            <router-link to="/admin/room-types" class="nav-link">
              <i class="fas fa-door-open"></i>
              <span v-if="!isCollapsed">Loại Phòng</span>
            </router-link>
          </li>
          <li>
            <router-link to="/admin/bookings" class="nav-link">
              <i class="fas fa-calendar-check"></i>
              <span v-if="!isCollapsed">Đặt Phòng</span>
            </router-link>
          </li>
          <li>
            <router-link to="/admin/users" class="nav-link">
              <i class="fas fa-users"></i>
              <span v-if="!isCollapsed">Người Dùng</span>
            </router-link>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.admin-sidebar {
  width: 250px;
  height: 100vh;
  background: var(--sidebar-bg);
  color: var(--sidebar-text);
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1000;
}

.sidebar-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.sidebar-header {
  padding: 15px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  min-height: 70px;
}

.admin-profile {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--border-color);
}

.admin-avatar {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
}

.admin-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.admin-details {
  flex: 1;
}

.admin-details h6 {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: white;
}

.admin-details small {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
}

.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-link {
  padding: 12px 15px;
  color: var(--sidebar-text) !important;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 15px;
  white-space: nowrap;
  transition: all 0.3s ease;
}

.nav-link i {
  width: 20px;
  text-align: center;
  font-size: 16px;
}

.nav-link:hover,
.nav-link.active {
  background: var(--hover-bg);
}

/* Tablet & Mobile */
@media (max-width: 1024px) {
  .admin-sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  
  .admin-sidebar.mobile-open {
    transform: translateX(0);
    width: 280px;
  }

  .sidebar-content {
    padding-top: 10px;
  }
  
  .admin-profile {
    padding: 15px 20px;
    margin-top: 0;
    background: none;
  }
}

/* iPad Mini & Mobile */
@media (max-width: 768px) {
  .admin-sidebar.mobile-open {
    width: 100%;
    max-width: 280px;
  }

  .admin-profile {
    padding: 15px 20px;
  }
}
</style>

<script>
export default {
  name: 'AdminSidebar',
  props: {
    isMobileOpen: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isCollapsed: false,
      isMobile: false,
      userAvatar: '/images/avt/avt.png'
    }
  },
  computed: {
    fullName() {
      return localStorage.getItem('full_name') || 'Admin User'
    },
    roleName() {
      return localStorage.getItem('role_name') || 'Administrator'
    }
  },
  created() {
    this.checkMobile();
    window.addEventListener('resize', this.checkMobile);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.checkMobile);
  },
  methods: {
    checkMobile() {
      this.isMobile = window.innerWidth <= 1024;
      this.isCollapsed = false;
    }
  }
}
</script>
