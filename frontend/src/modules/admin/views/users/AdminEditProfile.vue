<template>
  <AdminLayout>
    <div class="admin-edit-profile">
      <h1>Thông tin cá nhân</h1>
      
      <AdminProfile ref="profileRef" />
      
      <div class="action-buttons">
        <button class="save-button" @click="handleSave">
          Lưu thay đổi
        </button>
      </div>
    </div>
  </AdminLayout>
</template>

<script>
import { ref } from 'vue'
import AdminLayout from '@/modules/admin/components/shared/AdminLayout.vue'
import AdminProfile from '@/modules/admin/components/layout/user/AdminProfile.vue'
import { userApi } from '@/modules/admin/api/user.api'

export default {
  name: 'AdminEditProfile',
  components: {
    AdminLayout,
    AdminProfile
  },
  setup() {
    const profileRef = ref(null)

    const handleSave = async () => {
      try {
        const userId = localStorage.getItem('user_id')
        const profileComponent = profileRef.value
        
        if (profileComponent.selectedFile) {
          await profileComponent.saveAvatar()
        }

        const updateData = {
          full_name: profileComponent.editedInfo.full_name,
          email: profileComponent.editedInfo.email,
          phone_number: profileComponent.editedInfo.phone_number,
          address: profileComponent.editedInfo.address
        }

        await userApi.updateUser(userId, updateData)
        profileComponent.$emit('reload-info')
        alert('Cập nhật thông tin thành công!')
      } catch (error) {
        console.error('Lỗi khi cập nhật:', error)
        alert('Có lỗi xảy ra khi cập nhật thông tin!')
      }
    }

    return {
      profileRef,
      handleSave
    }
  }
}
</script>

<style scoped>
.admin-edit-profile {
  background: var(--card-bg);
  color: var(--text-primary);
  border-radius: 8px;
  box-shadow: 0 2px 4px var(--shadow-light);
  padding: 20px;
}

h1 {
  color: var(--text-primary);
}

.action-buttons {
  text-align: center;
  margin-top: 20px;
}

.save-button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.save-button:hover {
  background-color: var(--primary-hover);
}
</style>
