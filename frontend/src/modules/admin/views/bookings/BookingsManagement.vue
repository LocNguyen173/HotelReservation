<template>
  <AdminLayout>
    <div class="bookings-management">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div class="page-header">
          <h2>Quản lý đặt phòng</h2>
        </div>
        <!-- <button class="btn btn-primary" @click="addNewBooking">
          <i class="fas fa-plus me-2"></i>
          Thêm đặt phòng
        </button> -->
      </div>

      <BookingsTable ref="bookingsTable" />
    </div>
  </AdminLayout>
</template>

<script>
import AdminLayout from '@/modules/admin/components/shared/AdminLayout.vue'
import BookingsTable from '@/modules/admin/components/layout/booking/BookingsTable.vue'

export default {
  name: 'BookingsManagement',
  
  components: {
    AdminLayout,
    BookingsTable
  },

  methods: {
    addNewBooking() {
      this.$router.push('/admin/bookings/new')
    }
  }
}
</script>

<style scoped>
.bookings-management {
  height: 100%;
}

.page-header {
  margin-bottom: 1rem;
}

.page-header h2 {
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
  color: #333;
}
</style>