<template>
  <div class="room-table">

    <!-- Phần tìm kiếm và lọc -->
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div class="search-filter d-flex gap-2">
        <div class="search-wrapper">
          <SearchLayout 
            placeholder="Tìm kiếm số phòng..."
            @search="handleSearchInput"
          />
        </div>
        <div class="select-wrapper">
          <select class="form-select" v-model="selectedType" @change="handleSearch">
            <option value="">Tất cả loại phòng</option>
            <option v-for="type in roomTypes" :key="type.room_type_id" :value="type.room_type_id">
              {{ type.type_name }}
            </option>
          </select>
        </div>
        <div class="sort-wrapper">
          <select class="form-select" v-model="sortOrder" @change="handleSort">
            <option value="">Sắp xếp số phòng</option>
            <option value="asc">Tăng dần</option>
            <option value="desc">Giảm dần</option>
          </select>
        </div>
      </div>
      <records-per-page v-model="itemsPerPage" />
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
            <button class="btn btn-sm btn-info me-2" @click="viewDetails(room)">
              <i class="bi bi-eye"></i>
            </button>
            <button class="btn btn-sm btn-primary me-2" @click="editRoom(room)">
              <i class="bi bi-pencil"></i>
            </button>
            <button class="btn btn-sm btn-danger" @click="confirmDelete(room)">
              <i class="bi bi-trash"></i>
            </button>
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
  </div>
</template>

<script>
import { Modal } from 'bootstrap'
import roomApi from '../../../api/room.api'
import Pagination from '../../shared/Pagination.vue'
import RecordsPerPage from '../../shared/RecordsPerPage.vue'
import SearchLayout from '../../shared/SearchLayout.vue'

export default {
  name: 'RoomTable',
  components: {
    SearchLayout,
    Pagination,
    RecordsPerPage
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
        'available': 'bg-success',
        'occupied': 'bg-danger',
        'maintenance': 'bg-warning'
      }
      return classes[status] || 'bg-secondary'
    },
    getStatusText(status) {
      const texts = {
        'available': 'Trống',
        'occupied': 'Đã đặt',
        'maintenance': 'Bảo trì'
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
    async confirmDelete(room) {
      if (confirm(`Bạn có chắc muốn xóa phòng ${room.room_number}?`)) {
        try {
          await roomApi.deleteRoom(room.room_id)
          await this.fetchRooms()
          alert('Xóa phòng thành công')
        } catch (error) {
          alert('Lỗi khi xóa phòng')
          console.error('Lỗi:', error)
        }
      }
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
.room-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.search-filter {
  max-width: 850px;
  align-items: center;
}

.search-wrapper {
  flex: 2; /* Chiếm 3 phần */
}

.select-wrapper, .sort-wrapper {
  flex: 2; /* Mỗi select chiếm 1 phần */
  min-width: 150px;
}

.form-select {
  width: 100%;
}

.room-detail-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  margin-bottom: 10px;
  transition: transform 0.2s;
}

.room-detail-image:hover {
  transform: scale(1.02);
}

.room-images-container {
  height: 100%;
  border-right: 1px solid #dee2e6;
  padding-right: 20px;
}

.room-images-scroll {
  max-height: 500px;
  overflow-y: auto;
  padding-right: 10px;
}

.room-images-scroll::-webkit-scrollbar {
  width: 6px;
}

.room-images-scroll::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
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
</style>
