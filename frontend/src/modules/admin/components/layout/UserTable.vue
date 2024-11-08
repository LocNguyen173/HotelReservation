<template>
  <div class="user-table">
    <!-- Thêm RecordsPerPage component -->
    <div class="d-flex justify-content-end mb-3">
      <records-per-page
        v-model="itemsPerPage"
      />
    </div>

    <!-- Bảng Bootstrap -->
    <table class="table table-striped table-hover">
      <thead>
        <tr>
          <th scope="col">Họ tên</th>
          <th scope="col">Email</th>
          <th scope="col">Số điện thoại</th>
          <th scope="col">Trạng thái</th>
          <th scope="col">Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in paginatedUsers" :key="user.id">
          <td>{{ user.full_name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.phone_number }}</td>
          <td>
            <span :class="['badge', user.is_active ? 'bg-success' : 'bg-danger']">
              {{ user.is_active ? 'Hoạt động' : 'Không hoạt động' }}
            </span>
          </td>
          <td>
            <button class="btn btn-sm btn-info me-2" @click="viewDetails(user)">
              <i class="bi bi-eye"></i>
            </button>
            <!-- <button class="btn btn-sm btn-primary me-2" @click="editUser(user)">
              <i class="bi bi-pencil"></i>
            </button> -->
            <button class="btn btn-sm btn-danger" @click="deleteUser(user)">
              <i class="bi bi-trash"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Thêm loading và error states -->
    <div v-if="loading" class="text-center my-4">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Đang tải...</span>
      </div>
    </div>

    <div v-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>

    <!-- Thay thế phần phân trang cũ bằng component mới -->
    <pagination
      v-model:currentPage="currentPage"
      :totalPages="totalPages"
    />

    <!-- Modal chi tiết -->
    <div class="modal fade" id="detailModal" tabindex="-1" ref="detailModal">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Thông tin chi tiết người dùng</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedUser">
            <div class="row">
              <div class="col-12 col-sm-6 text-center">
                <img :src="selectedUser.avatar_url || 'default-avatar.png'" 
                     class="rounded-circle mb-3" 
                     style="width: 100px; height: 100px; object-fit: cover;">
              </div>
              <div class="col-12 col-sm-6">
                <p><strong>Họ tên:</strong> {{ selectedUser.full_name }}</p>
                <p><strong>Email:</strong> {{ selectedUser.email }}</p>
                <p><strong>SĐT:</strong> {{ selectedUser.phone_number }}</p>
                <p><strong>Địa chỉ:</strong> {{ selectedUser.address }}</p>
                <p><strong>Ngày tạo:</strong> {{ formatDate(selectedUser.created_at) }}</p>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Modal } from 'bootstrap'
import { userApi } from '../../api/user.api'
import Pagination from './Pagination.vue'
import RecordsPerPage from './RecordsPerPage.vue'

export default {
  name: 'UserTable',
  components: {
    Pagination,
    RecordsPerPage
  },
  data() {
    return {
      users: [],
      selectedUser: null,
      currentPage: 1,
      itemsPerPage: 10,
      modal: null,
      loading: false,
      error: null
    }
  },
  computed: {
    paginatedUsers() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.users.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.users.length / this.itemsPerPage)
    }
  },
  methods: {
    viewDetails(user) {
      this.selectedUser = user
      this.modal.show()
    },
    deleteUser(user) {
      // Xử lý xóa user
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString('vi-VN')
    },
    async fetchUsers() {
      try {
        this.loading = true
        const response = await userApi.getUsers()
        this.users = response.data
      } catch (error) {
        this.error = 'Không thể tải danh sách người dùng'
        if (error.response?.status === 401) {
          this.$router.push('/admin/login')
        }
        console.error('Lỗi:', error)
      } finally {
        this.loading = false
      }
    }
  },
  async mounted() {
    this.modal = new Modal(this.$refs.detailModal)
    await this.fetchUsers() // Gọi API khi component được mount
  }
}
</script>
