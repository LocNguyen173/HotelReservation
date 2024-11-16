<template>
  <admin-layout>
    <div class="row mb-4">
          <div class="col-12">
            <h1 class="page-title">Quản lý người dùng</h1>
          </div>
        </div>

    <div class="user-management">
      <div class="container">
        
        
        <!-- <div class="row mb-4">
          <div class="col-12">
            <button 
              class="btn btn-primary"
              @click="openCreateUserDialog"
            >
              Thêm người dùng mới
            </button>
          </div>
        </div> -->

        <div class="row">
          <div class="col-12">
            <user-table />
          </div>
        </div>
      </div>
    </div>
  </admin-layout>
</template>

<script>
import AdminLayout from '../../components/shared/AdminLayout.vue'
import UserTable from '../../components/layout/user/UserTable.vue'

export default {
  name: 'UserManagement',
  components: {
    AdminLayout,
    UserTable
  },
  methods: {
    openCreateUserDialog() {
      // Xử lý mở dialog tạo user mới
    }
  }
}
</script>

<style scoped>
/* .user-management {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin: 20px;
} */

table {
  width: 100%;
  background-color: #ffffff;
}

.page-title {
  font-size: 24px;
  font-weight: 500;
  color: #333;
  margin-bottom: 20px;
}
</style>
