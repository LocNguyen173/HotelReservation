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
// import { mapState } from 'vuex'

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
    this.updateThemeColors()
  },
  watch: {
    isDarkMode: {
      handler() {
        this.updateThemeColors()
      },
      immediate: true
    }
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
    },
    updateThemeColors() {
      const root = document.documentElement
      if (this.isDarkMode) {
        root.style.setProperty('--modal-overlay', 'rgba(0, 0, 0, 0.5)')
        root.style.setProperty('--modal-bg', '#2b2b2b')
        root.style.setProperty('--modal-color', '#e1e1e1')
        root.style.setProperty('--border-color', '#404040')
        root.style.setProperty('--input-bg', '#333')
        root.style.setProperty('--input-border', '#404040')
        root.style.setProperty('--input-focus-bg', '#404040')
        root.style.setProperty('--input-focus-border', '#505050')
        root.style.setProperty('--btn-close-filter', 'invert(1) grayscale(100%) brightness(200%)')
      } else {
        root.style.setProperty('--modal-overlay', 'rgba(0, 0, 0, 0.5)')
        root.style.setProperty('--modal-bg', '#fff')
        root.style.setProperty('--modal-color', '#212529')
        root.style.setProperty('--border-color', '#dee2e6')
        root.style.setProperty('--input-bg', '#fff')
        root.style.setProperty('--input-border', '#ced4da')
        root.style.setProperty('--input-focus-bg', '#fff')
        root.style.setProperty('--input-focus-border', '#86b7fe')
        root.style.setProperty('--btn-close-filter', 'none')
      }
    }
  },
  // computed: {
  //   ...mapState({
  //     isDarkMode: state => state.darkMode
  //   })
  // }
}
</script>

<style scoped>
.modal {
  background-color: var(--modal-overlay);
}

.modal-content {
  background-color: var(--modal-bg);
  color: var(--modal-color);
}

.modal-header {
  border-bottom: 1px solid var(--border-color);
}

.modal-footer {
  border-top: 1px solid var(--border-color);
}

.form-control, .form-select {
  background-color: var(--input-bg);
  border-color: var(--input-border);
  color: var(--modal-color);
}

.form-control:focus, .form-select:focus {
  background-color: var(--input-focus-bg);
  border-color: var(--input-focus-border);
  color: var(--modal-color);
}

.btn-close {
  filter: var(--btn-close-filter);
}

textarea {
  background-color: var(--input-bg) !important;
  color: var(--modal-color) !important;
}
</style>
