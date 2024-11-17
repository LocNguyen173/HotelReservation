<template>
  <ModalLayout 
    v-if="isVisible"
    title="Xác nhận xóa" 
    @close="hide"
    @save="handleConfirmDelete"
  >
    <p>Bạn có chắc chắn muốn xóa phòng "{{ room?.room_number }}"?</p>
    <div class="alert alert-warning border-start border-warning border-4">
      <div class="d-flex align-items-center mb-2">
        <i class="fas fa-exclamation-triangle text-warning me-2"></i>
        <span class="fw-medium">Lưu ý: Hành động này sẽ:</span>
      </div>
      <ul class="mb-0 ps-4">
        <li>Xóa tất cả thông tin của phòng này</li>
        <li>Xóa tất cả hình ảnh liên quan</li>
        <li>Xóa lịch sử đặt phòng</li>
        <li>Không thể khôi phục sau khi xóa</li>
      </ul>
    </div>

    <template #footer>
      <button type="button" class="btn btn-light" @click="hide">
        Hủy
      </button>
      <button 
        type="button" 
        class="btn btn-danger" 
        @click="handleConfirmDelete"
        :disabled="isDeleting"
      >
        <span v-if="isDeleting" class="spinner-border spinner-border-sm me-2"></span>
        {{ isDeleting ? 'Đang xóa...' : 'Xác nhận xóa' }}
      </button>
    </template>
  </ModalLayout>
</template>

<script>
import ModalLayout from '@/modules/admin/components/shared/ModalLayout.vue'
import roomApi from '../../../api/room.api'

export default {
  name: 'DeleteRoomForm',
  components: {
    ModalLayout
  },
  props: {
    room: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isVisible: false,
      isDeleting: false
    }
  },
  methods: {
    show() {
      this.isVisible = true
    },
    hide() {
      this.isVisible = false
      this.$emit('close')
    },
    async handleConfirmDelete() {
      if (!this.room) return
      
      this.isDeleting = true
      try {
        await roomApi.deleteRoom(this.room.room_id)
        this.$toast?.success('Xóa phòng thành công')
        this.$emit('success')
        this.hide()
      } catch (error) {
        console.error('Lỗi khi xóa phòng:', error)
        const errorMessage = error.response?.data?.message || 'Lỗi khi xóa phòng'
        this.$toast?.error(errorMessage)
      } finally {
        this.isDeleting = false
      }
    }
  }
}
</script>

<style scoped>
.alert {
  background-color: #fff8e1;
  border: none;
  padding: 1rem;
  margin-bottom: 0;
}

.alert i {
  font-size: 1.1rem;
}

.alert ul {
  margin-top: 0.5rem;
}

.alert ul li {
  margin-bottom: 0.25rem;
  color: #666;
}

.btn-light {
  background-color: #f5f5f5;
  border: none;
}

.btn-danger {
  background-color: #dc3545;
  border: none;
}
</style>
