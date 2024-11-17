<template>
  <admin-layout>
    <div class="room-type-management">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div class="page-header">
          <h2>Quản lý loại phòng</h2>
        </div>
        <button class="btn btn-primary" @click="showAddForm">
          <i class="fas fa-plus"></i> Thêm loại phòng
        </button>
      </div>

      <div class="content-card">
        <RoomTypesTable ref="roomTypesTable" />
      </div>

      <AddRoomTypeForm 
        ref="addRoomTypeForm"
        @success="handleAddSuccess" 
      />
    </div>
  </admin-layout>
</template>

<script>
import AdminLayout from '../../components/shared/AdminLayout.vue'
import RoomTypesTable from '../../components/layout/room-types/RoomTypesTable.vue'
import AddRoomTypeForm from '../../components/layout/room-types/AddRoomTypeForm.vue'

export default {
  name: 'RoomTypeManagement',
  components: {
    AdminLayout,
    RoomTypesTable,
    AddRoomTypeForm
  },
  methods: {
    showAddForm() {
      this.$refs.addRoomTypeForm.show()
    },
    handleAddSuccess() {
      this.$refs.roomTypesTable.fetchData()
      this.$toast?.success('Thêm loại phòng thành công')
    }
  }
}
</script>

<style scoped>
.room-type-management {
  height: 100%;
}

.page-header {
  margin-bottom: 1rem;
}

.page-header h2 {
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
  color: #333;
}

/* .content-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  height: calc(100% - 80px);
} */
</style>
