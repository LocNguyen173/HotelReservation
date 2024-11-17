<template>
  <div class="table-container">

    <!-- Phần tìm kiếm và lọc -->
    <div class="d-flex align-items-center justify-content-between mb-3">
      <div class="d-flex align-items-center gap-3">
        <div class="search-wrapper">
          <SearchLayout 
            placeholder="Tìm kiếm số phòng..."
            @search="handleSearchInput"
          />
        </div>
        <div class="select-wrapper">
          <CustomSelect
            v-model="selectedType"
            :options="roomTypeOptions"
            placeholder="Tất cả loại phòng"
            @change="handleSearch"
          />
        </div>
        <div class="sort-wrapper">
          <CustomSelect
            v-model="sortOrder"
            :options="sortOptions"
            placeholder="Sắp xếp số phòng"
            @change="handleSort"
          />
        </div>
      </div>
      <div>
        <RecordsPerPage
          v-model="itemsPerPage"
          :options="[5, 10, 25, 50, 100]"
        />
      </div>
    </div>

    <!-- Bảng danh sách phòng -->
    <table class="table table-striped table-hover">
      <thead>
        <tr>
          <th>Số phòng</th>
          <th>Loại phòng</th>
          <th>Giá cơ bản</th>
          <th>Trạng thái</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="room in paginatedRooms" :key="room.room_id">
          <td>{{ room.room_number }}</td>
          <td>{{ room.type_name }}</td>
          <td>{{ formatPrice(room.base_price) }}</td>
          <td>
            <span :class="['badge', getStatusBadgeClass(room.status)]">
              {{ getStatusText(room.status) }}
            </span>
          </td>
          <td>
            <div class="action-buttons">
              <button class="btn btn-view" @click="viewDetails(room)">
                <i class="fas fa-eye"></i>
              </button>
              <button class="btn btn-edit" @click="editRoom(room)">
                <i class="fas fa-edit"></i>
              </button>
              <button class="btn btn-delete" @click="showDeleteConfirm(room)">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Loading và error states -->
    <div v-if="loading" class="text-center my-4">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Đang tải...</span>
      </div>
    </div>

    <div v-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>

    <pagination
      v-model:currentPage="currentPage"
      :totalPages="totalPages"
    />

    <!-- Modal chi tiết phòng -->
    <div class="modal fade" id="roomDetailModal" tabindex="-1" ref="detailModal">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Chi tiết phòng</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedRoom">
            <div class="row">
              <div class="col-md-5">
                <div class="room-images-container">
                  <h6 class="mb-2">Ảnh phòng:</h6>
                  <div class="room-images-scroll">
                    <div v-if="selectedRoom.room_images?.length" class="d-flex flex-column gap-2">
                      {{ logImages() }}
                      <img 
                        v-for="(image, index) in selectedRoom.room_images" 
                        :key="index"
                        :src="image"
                        class="img-thumbnail room-detail-image"
                        alt="Ảnh phòng"
                      >
                    </div>
                    <div v-else class="text-muted">
                      Chưa có ảnh phòng
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-md-7">
                <div class="room-details">
                  <p><strong>Số phòng:</strong> {{ selectedRoom.room_number }}</p>
                  <p><strong>Loại phòng:</strong> {{ selectedRoom.type_name }}</p>
                  <p><strong>Giá:</strong> {{ formatPrice(selectedRoom.base_price) }}</p>
                  <p><strong>Sức chứa:</strong> {{ selectedRoom.capacity }} người</p>
                  <p><strong>Trạng thái:</strong> {{ getStatusText(selectedRoom.status) }}</p>
                  <div v-if="selectedRoom.amenities">
                    <strong>Tiện nghi:</strong>
                    <ul class="amenities-list">
                      <li v-for="amenity in selectedRoom.amenities" :key="amenity.amenity_id">
                        {{ amenity.amenity_name }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Thêm modal chỉnh sửa vào cuối template -->
    <div class="modal fade" id="editRoomModal" tabindex="-1" ref="editModal">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Chỉnh sửa phòng</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="handleUpdateRoom">
              <div class="mb-3">
                <label class="form-label">Số phòng</label>
                <input 
                  type="text" 
                  class="form-control" 
                  v-model="editingRoom.room_number" 
                  required
                >
              </div>

              <div class="mb-3">
                <label class="form-label">Loại phòng</label>
                <select 
                  class="form-select" 
                  v-model="editingRoom.room_type_id"
                  required
                >
                  <option v-for="type in roomTypes" 
                          :key="type.room_type_id" 
                          :value="type.room_type_id">
                    {{ type.type_name }}
                  </option>
                </select>
              </div>

              <div class="mb-3">
                <label class="form-label">Trạng thái</label>
                <select class="form-select" v-model="editingRoom.status" required>
                  <option value="available">Sẵn sàng</option>
                  <option value="occupied">Đã đặt</option>
                  <option value="maintenance">Bảo trì</option>
                </select>
              </div>

              <div class="mb-3">
                <label class="form-label">Ảnh hiện tại</label>
                <div class="d-flex flex-wrap gap-2">
                  <div v-for="(image, index) in editingRoom.room_images" 
                       :key="index" 
                       class="position-relative">
                    <img :src="image" 
                         class="img-thumbnail" 
                         style="width: 100px; height: 100px; object-fit: cover;">
                  </div>
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label">Thêm ảnh mới</label>
                <input 
                  type="file" 
                  class="form-control" 
                  @change="handleImageChange" 
                  multiple 
                  accept="image/*"
                >
              </div>

              <div class="text-end">
                <button type="button" 
                        class="btn btn-secondary me-2" 
                        data-bs-dismiss="modal">
                  Hủy
                </button>
                <button type="submit" 
                        class="btn btn-primary" 
                        :disabled="updating">
                  {{ updating ? 'Đang cập nhật...' : 'Cập nhật' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Thêm vào cuối template, trước thẻ đóng div cuối cùng -->
    <DeleteRoomForm
      ref="deleteRoomForm"
      :room="selectedRoom"
      @close="handleCloseDelete"
      @success="handleDeleteSuccess"
    />
  </div>
</template>

<script>
import { Modal } from 'bootstrap'
import roomApi from '../../../api/room.api'
import Pagination from '../../shared/Pagination.vue'
import RecordsPerPage from '../../shared/RecordsPerPage.vue'
import SearchLayout from '../../shared/SearchLayout.vue'
import '@/modules/admin/components/shared/TableStyles.vue'
import CustomSelect from '../../shared/CustomSelect.vue'
import DeleteRoomForm from './DeleteRoomForm.vue'

export default {
  name: 'RoomTable',
  components: {
    SearchLayout,
    Pagination,
    RecordsPerPage,
    CustomSelect,
    DeleteRoomForm
  },
  data() {
    return {
      rooms: [],
      roomTypes: [],
      selectedRoom: {
        amenities: []
      },
      currentPage: 1,
      itemsPerPage: 10,
      modal: null,
      loading: false,
      error: null,
      searchQuery: '',
      selectedType: '',
      debounceTimeout: null,
      editModal: null,
      editingRoom: {
        room_number: '',
        room_type_id: '',
        status: '',
        room_images: []
      },
      newImages: [],
      updating: false,
      sortOrder: '',
      sortOptions: [
        { value: '', label: 'Sắp xếp số phòng' },
        { value: 'asc', label: 'Tăng dần' },
        { value: 'desc', label: 'Giảm dần' }
      ]
    }
  },
  computed: {
    filteredRooms() {
      let rooms = this.rooms.filter(room => {
        const matchesSearch = room.room_number.toLowerCase().includes(this.searchQuery.toLowerCase())
        const matchesType = !this.selectedType || room.room_type_id === parseInt(this.selectedType)
        return matchesSearch && matchesType
      })

      // Sắp xếp nếu có chọn sortOrder
      if (this.sortOrder) {
        rooms.sort((a, b) => {
          const numA = parseInt(a.room_number)
          const numB = parseInt(b.room_number)
          return this.sortOrder === 'asc' ? numA - numB : numB - numA
        })
      }

      return rooms
    },
    paginatedRooms() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredRooms.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredRooms.length / this.itemsPerPage)
    },
    roomTypeOptions() {
      return [
        { value: '', label: 'Tất cả loại phòng' },
        ...this.roomTypes.map(type => ({
          value: type.room_type_id,
          label: type.type_name
        }))
      ]
    }
  },
  methods: {
    async fetchRooms() {
      try {
        this.loading = true
        const response = await roomApi.getAllRooms()
        this.rooms = response.data
      } catch (error) {
        this.error = 'Không thể tải danh sách phòng'
        console.error('Lỗi:', error)
      } finally {
        this.loading = false
      }
    },
    async fetchRoomTypes() {
      try {
        const response = await roomApi.getRoomTypes()
        this.roomTypes = response.data
      } catch (error) {
        console.error('Lỗi khi tải loại phòng:', error) 
      }
    },
    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(price)
    },
    getStatusBadgeClass(status) {
      const classes = {
        'Available': 'bg-success',
        'Occupied': 'bg-danger',
        'Maintenance': 'bg-warning'
      }
      return classes[status] || 'bg-secondary'
    },
    getStatusText(status) {
      const texts = {
        'Available': 'Trống',
        'Occupied': 'Đã đặt',
        'Maintenance': 'Bảo trì'
      }
      return texts[status] || status
    },
    logImages() {
      console.log('Room Images URLs:', this.selectedRoom.room_images)
      console.log('Room Images Type:', typeof this.selectedRoom.room_images)
      console.log('Room Data:', this.selectedRoom)
    },
    async viewDetails(room) {
      try {
        if (!room || !room.room_id) {
          console.error('Invalid room data:', room);
          return;
        }

        this.selectedRoom = {
          ...room,
          amenities: []
        };
        
        this.modal.show();
        
        const roomResponse = await roomApi.getRoomById(room.room_id);
        this.selectedRoom = roomResponse.data;

      } catch (error) {
        console.error('Lỗi khi lấy chi tiết phòng:', error);
      }
    },
    editRoom(room) {
      this.editingRoom = {
        room_id: room.room_id,
        room_number: room.room_number,
        room_type_id: room.room_type_id,
        status: room.status,
        room_images: room.room_images || []
      };
      this.newImages = [];
      this.editModal.show();
    },
    showDeleteConfirm(room) {
      this.selectedRoom = room
      this.$refs.deleteRoomForm.show()
    },
    handleCloseDelete() {
      this.selectedRoom = null
    },
    handleDeleteSuccess() {
      this.fetchRooms()
      this.selectedRoom = null
    },
    handleSearch() {
      clearTimeout(this.debounceTimeout)
      this.debounceTimeout = setTimeout(() => {
        this.currentPage = 1
      }, 300)
    },
    async handleUpdateRoom() {
      try {
        this.updating = true;
        
        // Log dữ liệu trước khi gửi
        console.log('Editing Room Data:', this.editingRoom);
        
        // Kiểm tra dữ liệu đầu vào
        if (!this.editingRoom.room_number || 
            !this.editingRoom.room_type_id || 
            !this.editingRoom.status) {
          alert('Vui lòng điền đầy đủ thông tin');
          return;
        }
        
        const updateData = {
          room_number: String(this.editingRoom.room_number),
          room_type_id: String(this.editingRoom.room_type_id),
          status: String(this.editingRoom.status).toLowerCase(),
          images: this.newImages
        };

        console.log('Sending update data:', updateData);

        const response = await roomApi.updateRoom(this.editingRoom.room_id, updateData);
        console.log('Update response:', response);
        
        await this.fetchRooms();
        this.editModal.hide();
        alert('Cập nhật phòng thành công!');
      } catch (error) {
        console.error('Lỗi khi cập nhật phòng:', error);
        alert('Có lỗi xảy ra khi cập nhật phòng: ' + 
              (error.response?.data?.message || error.message));
      } finally {
        this.updating = false;
      }
    },
    handleImageChange(event) {
      this.newImages = Array.from(event.target.files);
    },
    handleSearchInput(query) {
      this.searchQuery = query;
      this.handleSearch();
    },
    handleSort() {
      // Trigger lại việc hiển thị danh sách
      this.currentPage = 1
    }
  },
  async mounted() {
    this.modal = new Modal(this.$refs.detailModal)
    await this.fetchRooms()
    await this.fetchRoomTypes()
    this.editModal = new Modal(this.$refs.editModal);
  }
}
</script>

<style scoped>
.room-images-scroll {
  max-height: 500px;
  overflow-y: auto;
  padding-right: 10px;
}

.room-images-scroll::-webkit-scrollbar {
  width: 6px;
}

.room-images-scroll::-webkit-scrollbar-track {
  background: var(--bg-tertiary);
}

.room-images-scroll::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 3px;
}

.room-details {
  padding-left: 20px;
}

.amenities-list {
  list-style-type: none;
  padding-left: 0;
  margin-top: 10px;
}

.amenities-list li {
  padding: 5px 0;
  border-bottom: 1px solid #eee;
}

.amenities-list li:last-child {
  border-bottom: none;
}

.modal-xl {
  max-width: 1200px;
}

.img-thumbnail {
  transition: transform 0.2s;
}

.img-thumbnail:hover {
  transform: scale(1.05);
}

/* Style cho modal */
.modal-content {
  background: var(--modal-bg);
  color: var(--text-primary);
}

.modal-header {
  border-bottom: 1px solid var(--border-color);
}

.modal-footer {
  border-top: 1px solid var(--border-color);
}

.form-control,
.form-select {
  background-color: var(--input-bg);
  color: var(--text-primary);
  border-color: var(--border-color);
}

/* Style cho select và options của nó */
.select-wrapper .form-select,
.sort-wrapper .form-select {
  background-color: var(--input-bg);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  padding: 8px 12px;
  min-width: 180px;
}

/* Style đặc biệt cho dropdown menu */
.select-wrapper select option,
.sort-wrapper select option {
  background-color: var(--input-bg) !important; /* Thêm !important để ghi đè style mặc định của trình duyệt */
  color: var(--text-primary) !important;
}

/* Style cho option được chọn/hover */
.select-wrapper select option:checked,
.select-wrapper select option:hover,
.sort-wrapper select option:checked,
.sort-wrapper select option:hover {
  background-color: var(--primary-color) !important;
  color: white !important;
}
</style>
