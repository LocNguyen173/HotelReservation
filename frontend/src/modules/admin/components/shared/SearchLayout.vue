<template>
  <div class="search-container">
    <div class="search-box">
      <i class="fas fa-search search-icon"></i>
      <input 
        type="text" 
        :placeholder="placeholder"
        v-model="searchQuery"
        @input="handleSearch"
      >
    </div>
  </div>
</template>

<script>
export default {
  name: 'SearchLayout',
  props: {
    placeholder: {
      type: String,
      default: 'Tìm kiếm...'
    }
  },
  data() {
    return {
      searchQuery: ''
    }
  },
  methods: {
    handleSearch() {
      this.$emit('search', this.searchQuery)
    }
  }
}
</script>

<style scoped>
.search-container {
  margin: 20px 0;
}

.search-box {
  position: relative;
  max-width: 400px;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  z-index: 1;
}

input {
  width: 100%;
  padding: 10px 10px 10px 35px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
  background-color: var(--bg-primary) !important;
  color: var(--text-primary) !important;
  -webkit-appearance: none;
  appearance: none;
}

:root.dark-mode input,
[data-theme="dark"] input {
  background-color: var(--bg-primary) !important;
  color: var(--text-primary) !important;
}

input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px var(--shadow-light);
  background-color: var(--bg-primary) !important;
}

input::placeholder {
  color: var(--text-muted);
  opacity: 1;
}

input::-webkit-input-placeholder {
  color: var(--text-muted);
  opacity: 1;
}

input::-moz-placeholder {
  color: var(--text-muted);
  opacity: 1;
}
</style>
