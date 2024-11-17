<template>
  <div class="modal-wrapper">
    <div class="modal-container" :class="{ 'dark-theme': isDarkMode }">
      <!-- Header -->
      <div class="modal-header">
        <h4 class="modal-title">{{ title }}</h4>
        <button class="btn-close" @click="$emit('close')" :style="{ filter: 'var(--btn-close-filter)' }"></button>
      </div>

      <!-- Body -->
      <div class="modal-body">
        <slot></slot>
      </div>

      <!-- Footer -->
      <div class="modal-footer">
        <slot name="footer">
          <button class="btn btn-secondary" @click="$emit('close')">Hủy</button>
          <button class="btn btn-primary" @click="$emit('save')">Xác nhận</button>
        </slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ModalLayout',
  props: {
    title: {
      type: String,
      required: true
    }
  },
  computed: {
    isDarkMode() {
      const isDark = document.documentElement.classList.contains('dark-mode')
      console.log('Dark mode status:', isDark)
      return isDark
    }
  },
  watch: {
    isDarkMode: {
      immediate: true,
      handler(newVal) {
        console.log('Dark mode changed:', newVal)
      }
    }
  }
}
</script>

<style scoped>
.modal-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
}

.modal-container {
  background-color: var(--modal-bg);
  border-radius: 8px;
  box-shadow: 0 2px 8px var(--shadow-color);
  overflow-y: auto;
  max-height: 90vh;
}

.modal-header {
  padding: 1rem;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  margin: 0;
  color: var(--text-primary);
}

.modal-body {
  padding: 1rem;
  color: var(--text-primary);
}

.modal-footer {
  padding: 1rem;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: var(--btn-primary);
  color: white;
}

.btn-primary:hover {
  background-color: var(--btn-primary-hover);
}

.btn-secondary {
  background-color: var(--btn-bg);
  border-color: var(--border-color);
  color: var(--text-primary);
}

.btn-secondary:hover {
  background-color: var(--btn-hover-bg);
  border-color: var(--btn-hover-border);
}

.btn-close {
  background: transparent;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.25rem;
  color: var(--text-primary);
}
</style>
