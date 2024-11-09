<template>
  <div class="room-types-table">
    <div class="table-controls d-flex justify-content-between align-items-center">
        <SearchLayout 
            placeholder="Tìm kiếm loại phòng..." 
            @search="handleSearch"
        />
      <RecordsPerPage v-model="perPage" />
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên loại phòng</th>
            <th>Giá cơ bản/đêm</th>
            <th>Sức chứa</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(room, index) in paginatedRoomTypes" :key="room.room_type_id">
            <td>{{ calculateIndex(index) }}</td>
            <td>{{ room.type_name }}</td>
            <td>{{ formatPrice(room.base_price) }}</td>
            <td>{{ room.capacity }} người</td>
            <td>
              <div class="action-buttons">
                <button class="btn btn-info btn-sm me-2" @click="handleView(room)">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-warning btn-sm me-2" @click="handleEdit(room)">
                  <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" @click="handleDelete(room)">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="!paginatedRoomTypes.length">
            <td colspan="5" class="text-center">Không có dữ liệu</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination 
      :current-page="currentPage"
      :total-pages="totalPages"
      @update:current-page="handlePageChange"
    />

    <RoomTypeDetail
      ref="detailModal"
      :room-type-id="selectedRoomTypeId"
    />

    <EditRoomTypeForm
      ref="editForm"
      :room-type-id="selectedRoomTypeId"
      @success="handleEditSuccess"
    />

    <DeleteRoomTypeForm
      ref="deleteForm"
      :room-type="selectedRoomType"
      @success="handleDeleteSuccess"
    />
  </div>
</template>

<script>
import RecordsPerPage from '@/modules/admin/components/shared/RecordsPerPage.vue'
import SearchLayout from '@/modules/admin/components/shared/SearchLayout.vue'
import Pagination from '@/modules/admin/components/shared/Pagination.vue'
import roomApi from '../../../api/room.api'
import RoomTypeDetail from './RoomTypeDetail.vue'
import EditRoomTypeForm from './EditRoomTypeForm.vue'
import DeleteRoomTypeForm from './DeleteRoomTypeForm.vue'

export default {
  name: 'RoomTypesTable',
  components: {
    RecordsPerPage,
    SearchLayout,
    Pagination,
    RoomTypeDetail,
    EditRoomTypeForm,
    DeleteRoomTypeForm
  },
  data() {
    return {
      roomTypes: [],
      perPage: 10,
      currentPage: 1,
      searchQuery: '',
      showDetailModal: false,
      selectedRoomTypeId: null,
      showEditModal: false,
      showDeleteModal: false,
      selectedRoomType: null
    }
  },
  computed: {
    filteredRoomTypes() {
      if (!this.searchQuery) return this.roomTypes
      const query = this.searchQuery.toLowerCase()
      return this.roomTypes.filter(room => 
        room.type_name.toLowerCase().includes(query)
      )
    },
    totalPages() {
      return Math.ceil(this.filteredRoomTypes.length / this.perPage)
    },
    paginatedRoomTypes() {
      const start = (this.currentPage - 1) * this.perPage
      const end = start + this.perPage
      return this.filteredRoomTypes.slice(start, end)
    }
  },
  methods: {
    calculateIndex(index) {
      return (this.currentPage - 1) * this.perPage + index + 1
    },
    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(price)
    },
    handleSearch(query) {
      this.searchQuery = query
      this.currentPage = 1
    },
    handlePageChange(page) {
      this.currentPage = page
    },
    handleAddNew() {
      // Xử lý thêm mới
    },
    handleView(room) {
      this.selectedRoomTypeId = room.room_type_id
      this.$nextTick(() => {
        this.$refs.detailModal.show()
      })
    },
    handleEdit(room) {
      this.selectedRoomTypeId = room.room_type_id
      this.$nextTick(() => {
        this.$refs.editForm.show()
      })
    },
    handleDelete(room) {
      this.selectedRoomType = room
      this.$nextTick(() => {
        this.$refs.deleteForm.show()
      })
    },
    closeDeleteModal() {
      this.showDeleteModal = false
      this.selectedRoomType = null
    },
    handleEditSuccess() {
      this.fetchData()
      this.selectedRoomTypeId = null
      this.$toast?.success('Cập nhật loại phòng thành công')
    },
    handleDeleteSuccess() {
      this.fetchData()
      this.selectedRoomType = null
      this.$toast?.success('Xóa loại phòng thành công')
    },
    async fetchData() {
      try {
        const response = await roomApi.getRoomTypes()
        this.roomTypes = response.data
      } catch (error) {
        console.error('Lỗi khi lấy danh sách loại phòng:', error)
        this.$toast?.error('Không thể tải danh sách loại phòng')
      }
    },
    async fetchRoomTypes() {
      await this.fetchData()
    }
  },
  created() {
    this.fetchData()
  }
}
</script>

<style scoped>
.room-types-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.table-controls {
  margin-bottom: 1rem;
}

.action-buttons {
  white-space: nowrap;
}

.action-buttons button {
  padding: 0.25rem 0.5rem;
}

.action-buttons i {
  font-size: 14px;
}
</style>
