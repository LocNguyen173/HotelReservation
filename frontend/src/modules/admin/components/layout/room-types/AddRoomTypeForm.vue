<template>
  <div class="modal fade" ref="modal" tabindex="-1">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Thêm loại phòng mới</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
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

            <div class="mb-3">
              <label class="form-label">Giá cơ bản *</label>
              <input 
                v-model="formData.base_price"
                type="number" 
                class="form-control"
                required
              >
            </div>

            <div class="mb-3">
              <label class="form-label">Sức chứa *</label>
              <input 
                v-model="formData.capacity"
                type="number" 
                class="form-control"
                required
              >
            </div>

            <div class="mb-3">
              <label class="form-label">Tiện nghi</label>
              <AmenitySelector
                v-model="formData.amenities"
                :available-amenities="availableAmenities"
              />
            </div>

            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" @click="handleClose">Đóng</button>
              <button type="submit" class="btn btn-primary">Lưu</button>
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
  name: 'AddRoomTypeForm',
  components: {
    AmenitySelector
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
  mounted() {
    this.modal = new Modal(this.$refs.modal)
  },
  async created() {
    await this.fetchAmenities()
  },
  methods: {
    handleClose() {
      this.modal.hide()
      this.resetForm()
    },
    async fetchAmenities() {
      try {
        const response = await roomApi.getAmenities()
        this.availableAmenities = response.data
      } catch (error) {
        console.error('Lỗi khi lấy danh sách tiện nghi:', error)
        this.$toast?.error('Không thể lấy danh sách tiện nghi')
      }
    },
    async handleSubmit() {
      try {
        const amenityIds = this.formData.amenities.map(a => a.amenity_id)
        const submitData = {
          ...this.formData,
          amenities: amenityIds
        }
        
        const response = await roomApi.createRoomType(submitData)
        this.$emit('success', response.data.roomType)
        this.$toast?.success('Tạo loại phòng thành công')
        this.resetForm()
        this.handleClose()
      } catch (error) {
        console.error('Lỗi khi tạo loại phòng:', error)
        this.$toast?.error(error.response?.data?.message || 'Lỗi khi tạo loại phòng')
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
    },
    show() {
      this.modal.show()
      this.fetchAmenities()
    },
    hide() {
      this.modal.hide()
    }
  }
}
</script>

<style scoped>
.modal {
  background-color: rgba(0, 0, 0, 0.5);
}
</style>
