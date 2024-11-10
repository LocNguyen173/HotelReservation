<template>
  <AdminLayout>
    <div class="bookings-management">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>Quản lý đặt phòng</h2>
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
  padding: 20px;
}
</style>