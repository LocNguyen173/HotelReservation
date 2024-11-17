<template>
  <div class="records-per-page d-flex align-items-center">
    <label class="me-2">Hiển thị:</label>
    <select 
      class="form-select form-select-sm" 
      style="width: auto"
      :value="modelValue"
      @change="$emit('update:modelValue', parseInt($event.target.value))"
    >
      <option v-for="option in options" :key="option" :value="option">
        {{ option }}
      </option>
    </select>
    <span class="ms-2">kết quả</span>
  </div>
</template>

<script>
export default {
  name: 'RecordsPerPage',
  props: {
    modelValue: {
      type: Number,
      required: true
    },
    options: {
      type: Array,
      default: () => [5, 10, 25, 50, 100]
    }
  }
}
</script>

<style scoped>
.records-per-page {
  margin: 1rem 0;
  color: var(--text-primary);
}

.form-select {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  padding: 4px 24px 4px 12px;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23adb5bd' d='M6 8.825L1.175 4 2.238 2.938 6 6.7l3.763-3.762L10.825 4z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
}

[data-theme="light"] .form-select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666666' d='M6 8.825L1.175 4 2.238 2.938 6 6.7l3.763-3.762L10.825 4z'/%3E%3C/svg%3E");
}

.form-select:hover {
  border-color: var(--primary-color);
}

.form-select:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px var(--shadow-light);
  outline: none;
  background-color: var(--bg-primary);
}

.form-select option {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  padding: 8px;
}

.form-select:active,
.form-select:focus-visible {
  background-color: var(--bg-primary);
}

label, span {
  color: var(--text-primary);
}
</style>    