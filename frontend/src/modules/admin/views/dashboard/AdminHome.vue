<template>
  <div class="admin-home">
    <AdminLayout>
      <div class="dashboard-content">
        <div class="welcome-section">
          <h1>Chào mừng đến với Trang Quản trị</h1>
          <p>Quản lý khách sạn Sheraton</p>
        </div>

        <div class="stats-cards">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-bed"></i>
            </div>
            <div class="stat-info">
              <h3>50</h3>
              <p>Tổng số phòng</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-calendar-check"></i>
            </div>
            <div class="stat-info">
              <h3>30</h3>
              <p>Đặt phòng hôm nay</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-users"></i>
            </div>
            <div class="stat-info">
              <h3>120</h3>
              <p>Khách hàng</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-money-bill-wave"></i>
            </div>
            <div class="stat-info">
              <h3>15.5M</h3>
              <p>Doanh thu tháng</p>
            </div>
          </div>
        </div>

        <div class="dashboard-widgets">
          <!-- Thêm các widget khác sau -->
        </div>
      </div>
    </AdminLayout>
  </div>
</template>

<script>
import AdminLayout from '../../components/layout/AdminLayout.vue'

export default {
  name: 'AdminHome',
  components: {
    AdminLayout
  }
}
</script>

<style scoped>
.admin-home {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.content-wrapper {
  padding-top: 80px;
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

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 20px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  background: #1e3799;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}

.stat-info h3 {
  margin: 0;
  font-size: 24px;
  color: #1e3799;
}

.stat-info p {
  margin: 5px 0 0;
  color: #666;
}

/* Tablet */
@media (max-width: 1024px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile */
@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }

  .stat-card {
    padding: 15px;
  }

  .stat-icon {
    width: 50px;
    height: 50px;
    font-size: 20px;
  }
}
</style>