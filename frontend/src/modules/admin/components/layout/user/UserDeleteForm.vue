<template>
  <div class="modal fade" ref="modal" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Xác nhận xóa</h5>
          <button type="button" class="btn-close" @click="handleClose"></button>
        </div>
        <div class="modal-body">
          <p>Bạn có chắc chắn muốn xóa người dùng "{{ user?.full_name }}"?</p>
          <div class="alert alert-warning border-start border-warning border-4">
            <div class="d-flex align-items-center mb-2">
              <i class="fas fa-exclamation-triangle text-warning me-2"></i>
              <span class="fw-medium">Lưu ý: Hành động này sẽ:</span>
            </div>
            <ul class="mb-0 ps-4">
              <li>Xóa tất cả thông tin của người dùng này</li>
              <li>Xóa tất cả hình ảnh liên quan</li>
              <li>Xóa lịch sử đặt phòng của người dùng</li>
              <li>Không thể khôi phục sau khi xóa</li>
            </ul>
          </div>
        </div>
        <div class="modal-footer border-0 pt-0">
          <button type="button" class="btn btn-light" @click="handleClose">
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
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Modal } from 'bootstrap'
import { userApi } from '../../../api/user.api'

export default {
  name: 'UserDeleteForm',
  props: {
    user: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      modal: null,
      isDeleting: false
    }
  },
  mounted() {
    this.modal = new Modal(this.$refs.modal)
  },
  methods: {
    show() {
      if (this.user) {
        this.modal.show()
      }
    },
    hide() {
      this.modal.hide()
    },
    handleClose() {
      this.hide()
    },
    async handleConfirmDelete() {
      if (!this.user) return

      this.isDeleting = true
      try {
        await userApi.deleteUser(this.user.user_id)
        this.$toast?.success('Xóa người dùng thành công')
        this.$emit('success')
        this.handleClose()
      } catch (error) {
        console.error('Lỗi khi xóa người dùng:', error)
        const errorMessage = error.response?.data?.message || 'Lỗi khi xóa người dùng'
        this.$toast?.error(errorMessage)
      } finally {
        this.isDeleting = false
      }
    }
  }
}
</script>

<style scoped>
.modal-content {
  border: none;
  border-radius: 8px;
}

.modal-header {
  border-bottom: none;
  padding-bottom: 0;
}

.modal-title {
  font-size: 1.25rem;
  font-weight: 500;
}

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

.alert ul li:last-child {
  margin-bottom: 0;
}

.btn {
  padding: 0.5rem 1rem;
  font-weight: 500;
}

.btn-light {
  background-color: #f5f5f5;
  border: none;
}

.btn-light:hover {
  background-color: #e9e9e9;
}

.btn-danger {
  background-color: #dc3545;
  border: none;
}

.btn-danger:hover {
  background-color: #c82333;
}

.modal-footer {
  padding: 1rem;
}
</style>
