<template>
  <div class="admin-layout" :class="{ 'mobile-layout': isMobileMenuOpen }">
    <div class="sidebar-overlay" 
         v-if="isMobileMenuOpen" 
         @click="closeMobileMenu">
    </div>
    <AdminSidebar 
      :is-mobile-open="isMobileMenuOpen" 
      @close-mobile="closeMobileMenu" 
    />
    <div class="main-content">
      <AdminHeader @toggle-mobile-menu="toggleMobileMenu" />
      <div class="content-wrapper">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script>
import AdminHeader from './AdminHeader.vue'
import AdminSidebar from './AdminSidebar.vue'

export default {
  name: 'AdminLayout',
  data() {
    return {
      isMobileMenuOpen: false
    }
  },
  components: {
    AdminHeader,
    AdminSidebar
  },
  methods: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false;
    }
  }
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  margin-left: 250px;
  background: #f8f9fa;
}

.content-wrapper {
  padding: 20px;
  min-height: calc(100vh - 60px);
  margin-top: 60px;
}

.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: none;
}

/* Tablet & Mobile */
@media (max-width: 1024px) {
  .main-content {
    margin-left: 0;
  }
  
  .mobile-layout .sidebar-overlay {
    display: block;
  }
}

/* iPad Mini & Mobile */
@media (max-width: 768px) {
  .content-wrapper {
    padding: 15px;
  }
}
</style>
