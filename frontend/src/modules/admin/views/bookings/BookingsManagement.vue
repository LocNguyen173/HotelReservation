<template>
  <AdminLayout>
    <div class="bookings-management">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>Quản lý đặt phòng</h2>
        <button class="btn btn-primary" @click="addNewBooking">
          <i class="fas fa-plus me-2"></i>
          Thêm đặt phòng
        </button>
      </div>

      <div class="card mb-4">
        <div class="card-body">
          <div class="d-flex flex-wrap align-items-center gap-3">
            <SearchLayout 
              class="me-4" 
              placeholder="Tìm kiếm đặt phòng..."
              @search="handleSearch"
            />
            <RecordsPerPage
              v-model="itemsPerPage"
              @update:modelValue="handlePerPageChange"
            />
          </div>
        </div>
      </div>

      <BookingsTable 
        ref="bookingsTable"
        :loading="loading"
        :current-page="currentPage"
        :items-per-page="itemsPerPage"
        :search-query="searchQuery"
        @update:total-pages="totalPages = $event"
      />

      <div class="d-flex justify-content-center mt-4">
        <Pagination
          :current-page="currentPage"
          :total-pages="totalPages"
          @update:currentPage="handlePageChange"
        />
      </div>
    </div>
  </AdminLayout>
</template>

<script>
import AdminLayout from '@/modules/admin/components/shared/AdminLayout.vue'
import SearchLayout from '@/modules/admin/components/shared/SearchLayout.vue'
import RecordsPerPage from '@/modules/admin/components/shared/RecordsPerPage.vue'
import Pagination from '@/modules/admin/components/shared/Pagination.vue'
import BookingsTable from '@/modules/admin/components/layout/booking/BookingsTable.vue'

export default {
  name: 'BookingsManagement',
  
  components: {
    AdminLayout,
    SearchLayout,
    RecordsPerPage,
    Pagination,
    BookingsTable
  },

  data() {
    return {
      loading: false,
      currentPage: 1,
      totalPages: 1,
      itemsPerPage: 10,
      searchQuery: ''
    }
  },

  methods: {
    addNewBooking() {
      this.$router.push('/admin/bookings/new')
    },

    handleSearch(query) {
      this.searchQuery = query
      this.currentPage = 1
      this.fetchBookings()
    },

    handlePageChange(page) {
      this.currentPage = page
      this.fetchBookings()
    },

    handlePerPageChange(perPage) {
      this.itemsPerPage = perPage
      this.currentPage = 1
      this.fetchBookings()
    },

    async fetchBookings() {
      try {
        this.loading = true
        if (this.$refs.bookingsTable) {
          await this.$refs.bookingsTable.fetchBookings({
            page: this.currentPage,
            perPage: this.itemsPerPage,
            search: this.searchQuery
          })
        }
      } catch (error) {
        console.error('Lỗi khi tải dữ liệu:', error)
      } finally {
        this.loading = false
      }
    }
  },

  mounted() {
    this.fetchBookings()
  }
}
</script>

<style scoped>
.bookings-management {
  padding: 20px;
}

.gap-3 {
  gap: 1rem;
}
</style>
