<template>
    <div class="modal fade" id="addRoomModal" tabindex="-1" ref="modal">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Thêm phòng mới</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="handleSubmit">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Số phòng</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="formData.room_number"
                    required
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Loại phòng</label>
                  <select class="form-select" v-model="formData.room_type_id" required>
                    <option value="">Chọn loại phòng</option>
                    <option value="1">Tiêu chuẩn</option>
                    <option value="2">Cao cấp</option>
                    <option value="3">Gia đình</option>
                    <option value="4">Penthouse</option>
                  </select>
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Trạng thái</label>
                  <select class="form-select" v-model="formData.status" required>
                    <option value="available">Sẵn sàng</option>
                    <option value="maintenance">Bảo trì</option>
                  </select>
                </div>
                <div class="col-12 mb-3">
                  <label class="form-label">Ảnh phòng</label>
                  <input 
                    type="file" 
                    class="form-control" 
                    @change="handleImageChange" 
                    multiple 
                    accept="image/*"
                  >
                  <div class="image-preview mt-2" v-if="imagePreviewUrls.length">
                    <div class="d-flex flex-wrap gap-2">
                      <div v-for="(url, index) in imagePreviewUrls" :key="index" class="position-relative">
                        <img :src="url" class="preview-image">
                        <button 
                          type="button" 
                          class="btn-close position-absolute top-0 end-0 m-1"
                          @click="removeImage(index)"
                        ></button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
                <button type="submit" class="btn btn-primary" :disabled="loading">
                  <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                  Thêm phòng
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { Modal } from 'bootstrap'
  import roomApi from '../../../api/room.api'
  // import { mapState } from 'vuex'
  
  export default {
    name: 'AddRoomForm',
    data() {
      return {
        modal: null,
        formData: {
          room_number: '',
          room_type_id: '',
          status: 'available',
          images: []
        },
        imagePreviewUrls: [],
        loading: false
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
    methods: {
      show() {
        this.modal.show()
      },
      hide() {
        this.modal.hide()
      },
      handleImageChange(event) {
        const files = Array.from(event.target.files)
        files.forEach(file => {
          if (file.type.startsWith('image/')) {
            this.formData.images.push(file)
            const reader = new FileReader()
            reader.onload = e => this.imagePreviewUrls.push(e.target.result)
            reader.readAsDataURL(file)
          }
        })
      },
      removeImage(index) {
        this.formData.images.splice(index, 1)
        this.imagePreviewUrls.splice(index, 1)
      },
      async handleSubmit() {
        try {
          this.loading = true
          await roomApi.createRoom(this.formData)
          this.$emit('room-added')
          this.hide()
          this.resetForm()
        } catch (error) {
          console.error('Lỗi khi thêm phòng:', error)
          alert('Có lỗi xảy ra khi thêm phòng')
        } finally {
          this.loading = false
        }
      },
      resetForm() {
        this.formData = {
          room_number: '',
          room_type_id: '',
          status: 'available',
          images: []
        }
        this.imagePreviewUrls = []
      },
      updateThemeColors() {
        const root = document.documentElement
        if (this.isDarkMode) {
          root.style.setProperty('--modal-bg', '#2b2b2b')
          root.style.setProperty('--modal-color', '#e1e1e1')
          root.style.setProperty('--border-color', '#404040')
          root.style.setProperty('--input-bg', '#333')
          root.style.setProperty('--input-border', '#404040')
          root.style.setProperty('--input-focus-bg', '#404040')
          root.style.setProperty('--input-focus-border', '#505050')
          root.style.setProperty('--btn-close-filter', 'invert(1) grayscale(100%) brightness(200%)')
        } else {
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
  .preview-image {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 4px;
  }
  
  .image-preview {
    max-height: 300px;
    overflow-y: auto;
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
  
  .form-select option {
    background-color: var(--input-bg);
    color: var(--modal-color);
  }
  
  .btn-close {
    filter: var(--btn-close-filter);
  }
  </style>