<template>
  <ModalLayout 
    v-if="isVisible"
    title="Thêm phòng mới" 
    @close="hide"
    @save="handleSubmit"
  >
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
    </form>

    <template #footer>
      <button type="button" class="btn btn-secondary" @click="hide">Hủy</button>
      <button 
        type="submit" 
        class="btn btn-primary" 
        :disabled="loading"
        @click="handleSubmit"
      >
        <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
        Thêm phòng
      </button>
    </template>
  </ModalLayout>
</template>

<script>
import ModalLayout from '@/modules/admin/components/shared/ModalLayout.vue'
import roomApi from '../../../api/room.api'

export default {
  name: 'AddRoomForm',
  components: {
    ModalLayout
  },
  data() {
    return {
      isVisible: false,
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
  methods: {
    show() {
      this.isVisible = true
    },
    hide() {
      this.isVisible = false
      this.resetForm()
    },
    resetForm() {
      this.formData = {
        room_number: '',
        room_type_id: '',
        status: 'available',
        images: []
      }
      this.imagePreviewUrls = []
      this.loading = false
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
      } catch (error) {
        console.error('Lỗi khi thêm phòng:', error)
        alert('Có lỗi xảy ra khi thêm phòng')
      } finally {
        this.loading = false
      }
    }
  }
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
</style>