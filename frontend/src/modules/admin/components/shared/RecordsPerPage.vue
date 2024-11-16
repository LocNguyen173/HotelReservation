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
  background-color: var(--input-bg);
  color: var(--text-primary);
  border-color: var(--border-color);
}

.form-select option {
  background-color: var(--input-bg);
  color: var(--text-primary);
}

label, span {
  color: var(--text-primary);
}
</style>    