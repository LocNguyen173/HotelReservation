<template>
    <div class="custom-select" :class="{ 'open': isOpen }">
      <div class="selected" @click="toggleDropdown">
        <span>{{ selectedLabel || placeholder }}</span>
        <i class="fas fa-chevron-down"></i>
      </div>
      <div class="options" v-if="isOpen">
        <div 
          v-for="option in options" 
          :key="option.value"
          class="option"
          :class="{ 'selected': modelValue === option.value }"
          @click="selectOption(option)"
        >
          {{ option.label }}
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'CustomSelect',
    props: {
      modelValue: {
        required: true
      },
      options: {
        type: Array,
        required: true
      },
      placeholder: {
        type: String,
        default: 'Chọn một mục'
      }
    },
    emits: ['update:modelValue', 'change'],
    data() {
      return {
        isOpen: false
      }
    },
    computed: {
      selectedLabel() {
        const selected = this.options.find(opt => opt.value === this.modelValue)
        return selected ? selected.label : ''
      }
    },
    methods: {
      toggleDropdown() {
        this.isOpen = !this.isOpen
      },
      selectOption(option) {
        this.$emit('update:modelValue', option.value)
        this.$emit('change', option.value)
        this.isOpen = false
      },
      closeDropdown(e) {
        if (!this.$el.contains(e.target)) {
          this.isOpen = false
        }
      }
    },
    mounted() {
      document.addEventListener('click', this.closeDropdown)
    },
    beforeUnmount() {
      document.removeEventListener('click', this.closeDropdown)
    }
  }
  </script>
  
  <style scoped>
  .custom-select {
    position: relative;
    width: 180px;
    user-select: none;
  }
  
  .selected {
    padding: 8px 12px;
    background-color: var(--bg-primary);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .selected:hover {
    border-color: var(--primary-color);
  }
  
  .options {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: var(--bg-primary);
    border: 1px solid var(--border-color);
    border-top: none;
    border-radius: 0 0 4px 4px;
    max-height: 200px;
    overflow-y: auto;
    z-index: 1000;
    box-shadow: 0 2px 4px var(--shadow-color);
  }
  
  .option {
    padding: 8px 12px;
    cursor: pointer;
    color: var(--text-primary);
    background-color: var(--bg-primary);
  }
  
  .option:hover {
    background-color: var(--hover-bg);
  }
  
  .option.selected {
    background-color: var(--primary-color);
    color: white;
  }
  
  /* Đảm bảo dropdown menu có màu nền phù hợp */
  :root[data-theme="dark"] .options,
  :root[data-theme="dark"] .option {
    background-color: var(--bg-primary);
    color: var(--text-primary);
  }
  
  :root[data-theme="dark"] .selected {
    background-color: var(--bg-primary);
    color: var(--text-primary);
  }
  
  /* Scrollbar styling */
  .options::-webkit-scrollbar {
    width: 6px;
  }
  
  .options::-webkit-scrollbar-track {
    background: var(--bg-tertiary);
  }
  
  .options::-webkit-scrollbar-thumb {
    background: var(--text-muted);
    border-radius: 3px;
  }
  </style>