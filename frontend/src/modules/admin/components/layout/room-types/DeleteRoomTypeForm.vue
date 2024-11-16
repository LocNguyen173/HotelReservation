<template>
  <div class="modal fade" ref="modal" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Xác nhận xóa</h5>
          <button type="button" class="btn-close" @click="handleClose"></button>
        </div>
        <div class="modal-body">
          <p>Bạn có chắc chắn muốn xóa loại phòng "{{ roomType?.type_name }}"?</p>
          <div class="alert alert-warning">
            <i class="fas fa-exclamation-triangle me-2"></i>
            <span>Lưu ý: Hành động này sẽ:</span>
            <ul class="mb-0 mt-2">
              <li>Xóa tất cả thông tin của loại phòng này</li>
              <li>Xóa tất cả hình ảnh liên quan</li>
              <li>Xóa liên kết với các tiện nghi</li>
              <li>Không thể khôi phục sau khi xóa</li>
            </ul>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="handleClose">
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
import roomApi from '../../../api/room.api'
// import { mapState } from 'vuex'


export default {
  name: 'DeleteRoomTypeForm',
  props: {
    roomType: {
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
      if (this.roomType) {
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
      if (!this.roomType) return

      this.isDeleting = true
      try {
        await roomApi.deleteRoomType(this.roomType.room_type_id)
        this.$toast?.success('Xóa loại phòng thành công')
        this.$emit('success')
        this.handleClose()
      } catch (error) {
        console.error('Lỗi khi xóa loại phòng:', error)
        const errorMessage = error.response?.data?.error || 'Lỗi khi xóa loại phòng'
        this.$toast?.error(errorMessage)
      } finally {
        this.isDeleting = false
      }
    },
    updateThemeColors() {
      const root = document.documentElement
      if (this.isDarkMode) {
        root.style.setProperty('--modal-overlay', 'rgba(0, 0, 0, 0.5)')
        root.style.setProperty('--modal-bg', '#2b2b2b')
        root.style.setProperty('--modal-color', '#e1e1e1')
        root.style.setProperty('--border-color', '#404040')
        root.style.setProperty('--alert-bg', '#332d1f')
        root.style.setProperty('--alert-border', '#665c33')
        root.style.setProperty('--alert-color', '#e1e1e1')
        root.style.setProperty('--alert-icon-color', '#ffd866')
        root.style.setProperty('--btn-close-filter', 'invert(1) grayscale(100%) brightness(200%)')
      } else {
        root.style.setProperty('--modal-overlay', 'rgba(0, 0, 0, 0.5)')
        root.style.setProperty('--modal-bg', '#fff')
        root.style.setProperty('--modal-color', '#212529')
        root.style.setProperty('--border-color', '#dee2e6')
        root.style.setProperty('--alert-bg', '#fff3cd')
        root.style.setProperty('--alert-border', '#ffecb5')
        root.style.setProperty('--alert-color', '#664d03')
        root.style.setProperty('--alert-icon-color', '#664d03')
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

.alert {
  font-size: 0.9rem;
  background-color: var(--alert-bg);
  border-color: var(--alert-border);
  color: var(--alert-color);
}

.alert i {
  color: var(--alert-icon-color);
}

.btn-close {
  filter: var(--btn-close-filter);
}
</style>
