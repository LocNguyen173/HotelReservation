<template>
    <admin-layout>
      <div class="room-management">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div class="page-header">
            <h2>Quản lý phòng</h2>
          </div>
          <button class="btn btn-primary" @click="showAddRoom">
            <i class="bi bi-plus-circle me-2"></i>Thêm phòng mới
          </button>
        </div>
  
        <div class="content-card">
          <RoomTable ref="roomTable" @edit-room="editRoom" />
        </div>
  
        <AddRoomForm ref="addRoomForm" @room-added="handleRoomAdded" />
      </div>
    </admin-layout>
  </template>

<script>
import AdminLayout from '../../components/shared/AdminLayout.vue'
import RoomTable from '../../components/layout/room/RoomTable.vue'
import AddRoomForm from '../../components/layout/room/AddRoomForm.vue'

export default {
  name: 'RoomManagement',
  components: {
    AdminLayout,
    RoomTable,
    AddRoomForm
  },
  methods: {
    showAddRoom() {
        this.$refs.addRoomForm.show()
    },
    editRoom(room) {
      // Xử lý hiển thị form sửa phòng
    },
    handleRoomAdded() {
      this.$refs.roomTable.fetchRooms()
      this.$toast?.success('Thêm phòng thành công!')
    }
  }
}
</script>

<style scoped>
.room-management {
  height: 100%;
}

.page-header h2 {
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
  color: #333;
}

.content-card {
  background: var(--card-bg);
  border-radius: 8px;
  box-shadow: 0 2px 4px var(--shadow-light);
  height: calc(100% - 80px);
}
</style>
