<template>
  <div></div>
</template>

<style>
.table-container {
  background: var(--card-bg);
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px var(--shadow-light);
  margin-bottom: 20px;
}

.table {
  margin-bottom: 0;
  border-collapse: separate;
  border-spacing: 0;
}

.table thead th {
  background-color: var(--table-header-bg);
  color: var(--text-primary);
  border-bottom: 2px solid var(--table-border);
  padding: 12px;
  font-weight: 600;
}

.table tbody td {
  color: var(--text-primary);
  background-color: var(--card-bg);
  border-bottom: 1px solid var(--table-border);
  padding: 12px;
  vertical-align: middle;
}

.table tbody tr {
  background-color: var(--card-bg);
}

.table tbody tr:hover {
  background-color: var(--table-hover-bg);
  box-shadow: inset 0 0 0 9999px var(--table-hover-overlay);
}

/* Style cho badges */
.badge {
  padding: 6px 12px;
  font-weight: 500;
  border-radius: 4px;
}

.badge.bg-success {
  background-color: var(--badge-success) !important;
}

.badge.bg-danger {
  background-color: var(--badge-danger) !important;
}

.badge.bg-warning {
  background-color: var(--badge-warning) !important;
}

.badge.bg-info {
  background-color: var(--badge-info) !important;
}

/* Style cho buttons */
.action-buttons .btn {
  padding: 4px 8px;
  margin: 0 2px;
  color: var(--text-primary);
  background-color: var(--btn-bg);
  border: 1px solid var(--border-color);
  transition: all 0.2s ease;
}

.action-buttons .btn:hover {
  background-color: var(--btn-hover-bg);
  border-color: var(--btn-hover-border);
}

.action-buttons .btn i {
  font-size: 14px;
}

/* Style riêng cho từng loại button */
.action-buttons .btn-view {
  color: var(--info);
}

.action-buttons .btn-edit {
  color: var(--warning);
}

.action-buttons .btn-delete {
  color: var(--danger);
}

/* Style cho search và filter */
.table-controls {
  margin-bottom: 1rem;
}

.search-filter input,
.search-filter select {
  background-color: var(--input-bg);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  padding: 8px 12px;
}
</style>