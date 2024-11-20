<template>
  <div class="table-container">
    <!-- Điều chỉnh layout để search và records per page nằm cùng hàng -->
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div class="flex-grow-1 me-3">
        <search-layout
          placeholder="Tìm kiếm theo tên, email hoặc số điện thoại..."
          @search="handleSearch"
        />
      </div>
      <div>
        <records-per-page
          v-model="itemsPerPage"
        />
      </div>
    </div>

    <!-- Bảng Bootstrap -->
    <table class="table table-striped table-hover">
      <thead>
        <tr>
          <th scope="col">Họ tên</th>
          <th scope="col">Email</th>
          <th scope="col">Số điện thoại</th>
          <!-- <th scope="col">Trạng thái</th> -->
          <th scope="col">Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in paginatedUsers" :key="user.id">
          <td>{{ user.full_name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.phone_number }}</td>
          <!-- <td>
            <span :class="['badge', user.is_active ? 'bg-success' : 'bg-warning']">
              {{ user.is_active ? 'Đã xác thực' : 'Chưa xác thực' }}
            </span>
          </td> -->
          <td>
            <div class="action-buttons">
              <button class="btn btn-view" @click="viewDetails(user)">
                <i class="fas fa-eye"></i>
              </button>
              <!-- <button class="btn btn-edit" @click="editUser(user)">
                <i class="fas fa-edit"></i>
              </button> -->
              <button class="btn btn-delete" @click="deleteUser(user)">
                <i class="fas fa-trash"></i>
              </button>
            </div>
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
                <img :src="getAvatarUrl(selectedUser)" 
                     class="rounded-circle mb-3" 
                     style="width: 100px; height: 100px; object-fit: cover;"
                     @error="handleImageError">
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

    <user-delete-form 
      ref="deleteForm"
      :user="selectedUser"
      @success="handleDeleteSuccess"
    />
  </div>
</template>

<script>
import { Modal } from 'bootstrap'
import { userApi } from '../../../api/user.api'
import Pagination from '../../shared/Pagination.vue'
import RecordsPerPage from '../../shared/RecordsPerPage.vue'
import SearchLayout from '../../shared/SearchLayout.vue'
import defaultAvatar from '@/shared/assets/images/default-avatar.png'
import '@/modules/admin/components/shared/TableStyles.vue'
import UserDeleteForm from './UserDeleteForm.vue'

export default {
  name: 'UserTable',
  components: {
    Pagination,
    RecordsPerPage,
    SearchLayout,
    UserDeleteForm
  },
  data() {
    return {
      users: [],
      filteredUsers: [],
      searchQuery: '',
      selectedUser: null,
      currentPage: 1,
      itemsPerPage: 10,
      modal: null,
      loading: false,
      error: null,
      defaultAvatar
    }
  },
  computed: {
    paginatedUsers() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredUsers.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredUsers.length / this.itemsPerPage)
    }
  },
  methods: {
    handleSearch(query) {
      this.searchQuery = query
      this.currentPage = 1
      this.filterUsers()
    },
    filterUsers() {
      if (!this.searchQuery) {
        this.filteredUsers = [...this.users]
        return
      }
      
      const searchLower = this.searchQuery.toLowerCase()
      this.filteredUsers = this.users.filter(user => 
        user.full_name?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.phone_number?.toLowerCase().includes(searchLower)
      )
    },
    viewDetails(user) {
      console.log('Selected User:', user);
      console.log('Avatar URL:', user.avatar_url);
      this.selectedUser = user;
      this.modal.show();
    },
    deleteUser(user) {
      this.selectedUser = user
      this.$refs.deleteForm.show()
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString('vi-VN')
    },
    async fetchUsers() {
      try {
        this.loading = true;
        const response = await userApi.getUsers();
        this.users = response.data;
        console.log('Fetched users:', this.users);
        this.users.forEach(user => {
          console.log(`User ${user.full_name} avatar:`, user.avatar_url);
        });
        this.filteredUsers = [...this.users];
      } catch (error) {
        this.error = 'Không thể tải danh sách người dùng';
        if (error.response?.status === 401) {
          this.$router.push('/admin/login');
        }
        console.error('Lỗi:', error);
      } finally {
        this.loading = false;
      }
    },
    getAvatarUrl(user) {
      if (!user || !user.avatar_url) {
        console.log('No avatar URL found, using default');
        return this.defaultAvatar;
      }

      console.log('Processing avatar URL:', user.avatar_url);
      
      try {
        const url = new URL(user.avatar_url);
        console.log('Valid URL:', url.href);
        return url.href;
      } catch (e) {
        console.error('Invalid URL:', e);
        return this.defaultAvatar;
      }
    },
    handleImageError(e) {
      console.error('Image failed to load');
      e.target.src = this.defaultAvatar;
    },
    handleDeleteSuccess() {
      this.fetchUsers() // Tải lại danh sách sau khi xóa
    }
  },
  async mounted() {
    this.modal = new Modal(this.$refs.detailModal)
    await this.fetchUsers()
  }
}
</script>

<style scoped>
.user-table {
  background: var(--card-bg);
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px var(--shadow-light);
}

.table {
  color: var(--text-primary);
}

.table thead th {
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  border-color: var(--border-color);
}

.table tbody td {
  color: var(--text-primary);
  border-color: var(--border-color);
}

.modal-content {
  background: var(--modal-bg);
  color: var(--text-primary);
}

.modal-header,
.modal-footer {
  border-color: var(--border-color);
}

.btn-close {
  filter: var(--btn-close-filter);
}

/* Thêm style để đảm bảo search container không có margin */
:deep(.search-container) {
  margin: 0;
}

/* Thêm style cho badge */
.badge {
  padding: 8px 12px;
  font-size: 0.85rem;
  font-weight: 500;
}

.bg-warning {
  background-color: #ffc107 !important;
  color: #000 !important;
}

.bg-success {
  background-color: #198754 !important;
  color: #fff !important;
}
</style>
