<template>
<<<<<<< HEAD
    <div class="admin-home">
      <AdminHeader />
      <div class="content-wrapper">
        <div class="container">
          <div class="welcome-section">
            <h1>Chào mừng đến với Trang Quản trị</h1>
            <p>Quản lý khách sạn Sheraton</p>
          </div>
          
          <!-- Có thể thêm các thống kê dashboard ở đây -->
          <div class="dashboard-stats">
            <!-- Nội dung dashboard sẽ được thêm sau -->
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import AdminHeader from '../../components/layout/AdminHeader.vue'
  
  export default {
    name: 'AdminHome',
    components: {
      AdminHeader
    }
  }
  </script>
  
  <style scoped>
  .admin-home {
    min-height: 100vh;
    background-color: #f8f9fa;
  }
  
  .content-wrapper {
    padding-top: 80px; /* Để tránh content bị che bởi fixed header */
  }
  
  .welcome-section {
    text-align: center;
    padding: 40px 0;
  }
  
  .welcome-section h1 {
    color: #1e3799;
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
  
  .welcome-section p {
    color: #666;
    font-size: 1.2rem;
  }
  
  .dashboard-stats {
    margin-top: 2rem;
  }
  </style>
=======
  <div class="admin-home">
    <AdminHeader />
    <div class="content-wrapper">
      <div class="container">
        <div class="welcome-section">
          <h1>Chào mừng đến với Trang Quản trị</h1>
          <p>Quản lý khách sạn Sheraton</p>
        </div>
        
        <!-- Có thể thêm các thống kê dashboard ở đây -->
        <div class="dashboard-stats">
          <!-- Nội dung dashboard sẽ được thêm sau -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AdminHeader from '../../components/layout/AdminHeader.vue'

export default {
  name: 'AdminHome',
  components: {
    AdminHeader
  }
}
</script>

<style scoped>
.admin-home {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.content-wrapper {
  padding-top: 80px; /* Để tránh content bị che bởi fixed header */
}

.welcome-section {
  text-align: center;
  padding: 40px 0;
}

.welcome-section h1 {
  color: #1e3799;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.welcome-section p {
  color: #666;
  font-size: 1.2rem;
}

.dashboard-stats {
  margin-top: 2rem;
}
</style>
>>>>>>> origin/LocBranch
