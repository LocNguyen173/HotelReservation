<template>
  <div class="modal fade" ref="modal" tabindex="-1">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Chỉnh sửa loại phòng</h5>
          <button type="button" class="btn-close" @click="handleClose"></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleSubmit">
            <div class="mb-3">
              <label class="form-label">Tên loại phòng *</label>
              <input 
                v-model="formData.type_name"
                type="text" 
                class="form-control"
                required
              >
            </div>

            <div class="mb-3">
              <label class="form-label">Mô tả</label>
              <textarea 
                v-model="formData.description"
                class="form-control"
                rows="3"
              ></textarea>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Giá cơ bản *</label>
                <input 
                  v-model="formData.base_price"
                  type="number" 
                  class="form-control"
                  required
                >
              </div>

              <div class="col-md-6 mb-3">
                <label class="form-label">Sức chứa *</label>
                <input 
                  v-model="formData.capacity"
                  type="number" 
                  class="form-control"
                  required
                >
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Tiện nghi</label>
              <AmenitySelector
                v-model="formData.amenities"
                :available-amenities="availableAmenities"
              />
            </div>

            <div class="text-end">
              <button type="button" class="btn btn-secondary me-2" @click="handleClose">
                Hủy
              </button>
              <button type="submit" class="btn btn-primary">
                Lưu thay đổi
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AmenitySelector from './AmenitySelector.vue'
import roomApi from '../../../api/room.api'
import { Modal } from 'bootstrap'

export default {
  name: 'EditRoomTypeForm',
  components: {
    AmenitySelector
  },
  props: {
    roomTypeId: {
      type: [Number, String],
      required: true
    }
  },
  data() {
    return {
      formData: {
        type_name: '',
        description: '',
        base_price: '',
        capacity: '',
        amenities: []
      },
      availableAmenities: [],
      modal: null
    }
  },
  watch: {
    show(newVal) {
      if (newVal) {
        this.fetchRoomTypeData()
        this.fetchAmenities()
      }
    }
  },
  mounted() {
    this.modal = new Modal(this.$refs.modal)
  },
  methods: {
    async fetchRoomTypeData() {
      try {
        const response = await roomApi.getRoomTypeById(this.roomTypeId)
        const roomType = response.data
        
        this.formData = {
          type_name: roomType.type_name,
          description: roomType.description || '',
          base_price: roomType.base_price,
          capacity: roomType.capacity,
          amenities: roomType.amenities || []
        }
      } catch (error) {
        console.error('Lỗi khi lấy thông tin loại phòng:', error)
        this.$toast?.error('Không thể lấy thông tin loại phòng')
      }
    },
    async fetchAmenities() {
      try {
        const response = await roomApi.getAmenities()
        this.availableAmenities = response.data
      } catch (error) {
        console.error('Lỗi khi lấy danh sách tiện nghi:', error)
        this.$toast?.error('Không thể tải danh sách tiện nghi')
      }
    },
    show() {
      this.modal.show()
      this.fetchRoomTypeData()
      this.fetchAmenities()
    },
    hide() {
      this.modal.hide()
    },
    handleClose() {
      this.hide()
      this.resetForm()
    },
    async handleSubmit() {
      try {
        const submitData = {
          ...this.formData,
          amenities: this.formData.amenities.map(a => a.amenity_id)
        }
        
        await roomApi.updateRoomType(this.roomTypeId, submitData)
        this.$emit('success')
        this.$toast?.success('Cập nhật loại phòng thành công')
        this.handleClose()
      } catch (error) {
        console.error('Lỗi khi cập nhật loại phòng:', error)
        this.$toast?.error(error.response?.data?.message || 'Lỗi khi cập nhật loại phòng')
      }
    },
    resetForm() {
      this.formData = {
        type_name: '',
        description: '',
        base_price: '',
        capacity: '',
        amenities: []
      }
    }
  }
}
</script>

<style scoped>
.modal {
  background-color: rgba(0, 0, 0, 0.5);
}

.modal-content {
  background-color: #2b2b2b;
  color: #e1e1e1;
}

.modal-header {
  border-bottom: 1px solid #404040;
}

.modal-footer {
  border-top: 1px solid #404040;
}

.form-control, .form-select {
  background-color: #333;
  border-color: #404040;
  color: #e1e1e1;
}

.form-control:focus, .form-select:focus {
  background-color: #404040;
  border-color: #505050;
  color: #e1e1e1;
}

.btn-close {
  filter: invert(1) grayscale(100%) brightness(200%);
}

textarea {
  background-color: #333 !important;
  color: #e1e1e1 !important;
}
</style>
