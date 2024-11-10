<template>
  <div class="admin-home">
    <AdminLayout>
      <div class="dashboard-content">
        <div class="welcome-section">
          <h1>Chào mừng đến với Trang Quản Trị</h1>
          <p>Quản lý khách sạn Sheraton</p>
        </div>

        <div class="stats-cards">
          <div class="stat-card" @click="$router.push('/admin/rooms')" style="cursor: pointer">
            <div class="stat-info">
              <h3>{{ stats.totalRooms }}</h3>
              <p>Tổng số phòng</p>
            </div>
          </div>

          <div class="stat-card" @click="$router.push('/admin/bookings')" style="cursor: pointer">
            <div class="stat-info">
              <h3>{{ stats.todayBookings }}</h3>
              <p>Đặt phòng hôm nay</p>
            </div>
          </div>

          <div class="stat-card" @click="$router.push('/admin/users')" style="cursor: pointer">
            <div class="stat-info">
              <h3>{{ stats.totalCustomers }}</h3>
              <p>Tổng khách hàng</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-info">
              <h3>{{ formatCurrency(stats.lastMonthRevenue) }}</h3>
              <p>Doanh thu tháng trước</p>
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
import AdminLayout from '../../components/shared/AdminLayout.vue'
import { ref, onMounted } from 'vue'

export default {
  name: 'AdminHome',
  components: {
    AdminLayout
  },
  setup() {
    const stats = ref({
      totalRooms: 0,
      todayBookings: 0,
      totalCustomers: 0,
      lastMonthRevenue: 0
    })

    const formatCurrency = (value) => {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(value)
    }

    const fetchDashboardStats = async () => {
      try {
        const response = await fetch('/api/admin/dashboard-stats')
        const data = await response.json()
        stats.value = data
      } catch (error) {
        console.error('Lỗi khi tải dữ liệu:', error)
      }
    }

    onMounted(() => {
      fetchDashboardStats()
    })

    return {
      stats,
      formatCurrency
    }
  }
}
</script>

<style scoped>
.admin-home {
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3799 0%, #0c2461 100%);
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
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
  animation: fadeIn 1s ease-in;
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
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 20px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.stat-icon {
  background: linear-gradient(45deg, #1e3799, #4a69bd);
  width: 60px;
  height: 60px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  transition: all 0.3s ease;
}

.stat-card:hover .stat-icon {
  transform: scale(1.1);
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

.dashboard-content {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 30px;
  margin: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.dashboard-content:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>