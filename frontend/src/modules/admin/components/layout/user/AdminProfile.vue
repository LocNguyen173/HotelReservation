<template>
  <div class="admin-profile">
    <div class="profile-header">
      <div class="avatar-container">
        <img :src="previewImage || userInfo.avatar_url || defaultAvatarUrl" 
             alt="Avatar" 
             class="avatar-image">
        <div class="avatar-upload">
          <label for="avatar-input" class="upload-button">
            <i class="fas fa-camera"></i>
          </label>
          <input 
            type="file" 
            id="avatar-input" 
            accept="image/*"
            @change="handleAvatarChange"
            style="display: none"
          >
        </div>
      </div>
      <div class="editable-name">
        <input v-if="editingField.full_name"
               v-model="editedInfo.full_name"
               @blur="saveField('full_name')"
               @keyup.enter="saveField('full_name')"
               type="text"
               class="name-input">
        <h2 v-else class="user-name" @click="startEditing('full_name')">
          {{ userInfo.full_name }}
          <i class="fas fa-edit edit-icon"></i>
        </h2>
      </div>
    </div>
    
    <div class="profile-info">
      <div class="info-item">
        <label>Email:</label>
        <div class="editable-field">
          <span v-if="!editingField.email">{{ userInfo.email }}</span>
          <input v-else
                 v-model="editedInfo.email"
                 @blur="saveField('email')"
                 @keyup.enter="saveField('email')"
                 type="email">
          <i class="fas fa-edit" @click="startEditing('email')"></i>
        </div>
      </div>

      <div class="info-item">
        <label>Số điện thoại:</label>
        <div class="editable-field">
          <span v-if="!editingField.phone_number">{{ userInfo.phone_number }}</span>
          <input v-else
                 v-model="editedInfo.phone_number"
                 @blur="saveField('phone_number')"
                 @keyup.enter="saveField('phone_number')"
                 type="text">
          <i class="fas fa-edit" @click="startEditing('phone_number')"></i>
        </div>
      </div>

      <div class="info-item">
        <label>Địa chỉ:</label>
        <div class="editable-field">
          <span v-if="!editingField.address">{{ userInfo.address }}</span>
          <input v-else
                 v-model="editedInfo.address"
                 @blur="saveField('address')"
                 @keyup.enter="saveField('address')"
                 type="text">
          <i class="fas fa-edit" @click="startEditing('address')"></i>
        </div>
      </div>

      <div class="info-item">
        <label>Ngày tham gia:</label>
        <div class="static-field">
          {{ formatDate(userInfo.created_at) }}
        </div>
      </div>

      <div class="info-item">
        <label>Mật khẩu:</label>
        <div class="password-fields">
          <div v-if="!editingField.password" class="change-password">
            <button @click="startEditing('password')" class="btn-change-password">
              <i class="fas fa-key"></i> Đổi mật khẩu
            </button>
          </div>
          <div v-else class="password-inputs">
            <input
              type="password"
              v-model="editedInfo.password"
              placeholder="Mật khẩu mới"
              class="password-input"
            >
            <input
              type="password"
              v-model="editedInfo.confirmPassword"
              placeholder="Xác nhận mật khẩu"
              class="password-input"
              :class="{ 'error': !passwordsMatch }"
            >
            <div class="password-actions">
              <button @click="savePassword" 
                      class="btn-save" 
                      :disabled="!canSavePassword">
                Lưu
              </button>
              <button @click="cancelPasswordEdit" class="btn-cancel">
                Hủy
              </button>
            </div>
            <span v-if="!passwordsMatch" class="error-message">
              Mật khẩu không khớp
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted, defineEmits } from 'vue'
import { userApi } from '@/modules/admin/api/user.api'
import defaultAvatarUrl from '@/shared/assets/images/default-avatar.png'

export default {
  name: 'AdminProfile',
  setup() {
    const userInfo = ref({
      full_name: '',
      email: '',
      phone_number: '',
      address: '',
      avatar_url: defaultAvatarUrl,
      created_at: ''
    })

    const editingField = reactive({
      full_name: false,
      email: false,
      phone_number: false,
      address: false,
      password: false
    })

    const editedInfo = reactive({
      full_name: '',
      email: '',
      phone_number: '',
      address: '',
      password: '',
      confirmPassword: ''
    })

    const passwordsMatch = computed(() => {
      return !editedInfo.password || editedInfo.password === editedInfo.confirmPassword
    })

    const canSavePassword = computed(() => {
      return editedInfo.password && editedInfo.password === editedInfo.confirmPassword
    })

    const formatDate = (date) => {
      return new Date(date).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      })
    }

    const savePassword = async () => {
      if (!canSavePassword.value) return

      try {
        const userId = localStorage.getItem('user_id')
        await userApi.updateUser(userId, { password: editedInfo.password })
        editingField.password = false
        editedInfo.password = ''
        editedInfo.confirmPassword = ''
      } catch (error) {
        console.error('Lỗi khi đổi mật khẩu:', error)
      }
    }

    const cancelPasswordEdit = () => {
      editingField.password = false
      editedInfo.password = ''
      editedInfo.confirmPassword = ''
    }

    const loadUserInfo = async () => {
      try {
        const userId = localStorage.getItem('user_id')
        const response = await userApi.getUserById(userId)
        userInfo.value = {
          ...response.data,
          avatar_url: response.data.avatar_url || defaultAvatarUrl
        }
        Object.assign(editedInfo, response.data)
      } catch (error) {
        console.error('Lỗi khi tải thông tin:', error)
      }
    }

    const startEditing = (field) => {
      editingField[field] = true
      editedInfo[field] = userInfo.value[field]
    }

    const saveField = async (field) => {
      try {
        const userId = localStorage.getItem('user_id')
        const updateData = { [field]: editedInfo[field] }
        
        await userApi.updateUser(userId, updateData)
        userInfo.value[field] = editedInfo[field]
        editingField[field] = false
      } catch (error) {
        console.error('Lỗi khi cập nhật:', error)
        editedInfo[field] = userInfo.value[field]
      }
    }

    const selectedFile = ref(null)
    const previewImage = ref(null)

    const handleAvatarChange = (event) => {
      const file = event.target.files[0]
      if (!file) return
      
      selectedFile.value = file
      previewImage.value = URL.createObjectURL(file)
    }

    const saveAvatar = async () => {
        if (!selectedFile.value) return

        try {
            const formData = new FormData()
            formData.append('avatar', selectedFile.value)
            
            const userId = localStorage.getItem('user_id')
            const response = await userApi.updateAvatar(userId, formData)
            
            // Cập nhật URL avatar mới
            userInfo.value.avatar_url = response.data.avatar_url
        } catch (error) {
            console.error('Lỗi khi lưu ảnh:', error)
            throw error
        }
        }

     // Thêm watch cho event
     onMounted(() => {
      loadUserInfo()
    })

    // Expose event handler
    defineEmits(['reload-info'])

    return {
      userInfo,
      editingField,
      editedInfo,
      defaultAvatarUrl,
      startEditing,
      saveField,
      handleAvatarChange,
      passwordsMatch,
      canSavePassword,
      formatDate,
      savePassword,
      cancelPasswordEdit,
      previewImage,
      selectedFile,
      saveAvatar
    }
  }
}
</script>

<style scoped>
.admin-profile {
  background: var(--card-bg);
  color: var(--text-primary);
  padding: 20px;
  border-radius: 8px;
}

.profile-header {
  text-align: center;
  margin-bottom: 30px;
}

.avatar-container {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 0 auto;
}

.avatar-image {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.avatar-upload {
  position: absolute;
  bottom: 0;
  right: 0;
}

.upload-button {
  background: #4CAF50;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.3s;
}

.upload-button:hover {
  background: #45a049;
}

.editable-field {
  display: flex;
  align-items: center;
  gap: 10px;
}

.editable-field input {
  padding: 5px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.editable-field i {
  cursor: pointer;
  color: #666;
}

.editable-field i:hover {
  color: #4CAF50;
}

.user-name {
  font-size: 24px;
  margin: 10px 0;
}

.profile-info {
  margin-top: 30px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  background: var(--card-bg);
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.info-item {
  margin-bottom: 24px;
  display: grid;
  grid-template-columns: 150px 1fr;
  align-items: center;
  gap: 20px;
}

.info-item label {
  color: var(--text-secondary);
  font-weight: 600;
  font-size: 0.95rem;
  opacity: 0.9;
}

.editable-field {
  position: relative;
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  color: var(--text-primary);
}

.editable-field:hover {
  border-color: #4CAF50;
  background: rgba(255, 255, 255, 0.08);
}

.editable-field input {
  background: transparent;
  border: none;
  width: 100%;
  padding: 4px 0;
  color: var(--text-primary);
  font-size: 0.95rem;
}

.editable-field input:focus {
  outline: none;
}

.editable-field i.fa-edit {
  color: #4CAF50;
  opacity: 0;
  transition: opacity 0.2s ease;
  position: absolute;
  right: 12px;
}

.editable-field:hover i.fa-edit {
  opacity: 1;
}

.password-fields {
  width: 100%;
}

.btn-change-password {
  background-color: transparent !important;
  color: #4CAF50;
  border: 2px solid #4CAF50;
  padding: 8px 20px;
  border-radius: 6px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-change-password:hover {
  background-color: #4CAF50 !important;
  color: white;
}

.password-inputs {
  background: rgba(255, 255, 255, 0.05);
  padding: 20px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.password-input {
  margin-bottom: 12px;
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.password-actions {
  margin-top: 16px;
}

.btn-save,
.btn-cancel {
  padding: 8px 24px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.static-field {
  background: rgba(255, 255, 255, 0.05);
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.editable-name {
  margin-top: 15px;
}

.name-input {
  font-size: 24px;
  text-align: center;
  width: 100%;
  max-width: 300px;
  padding: 5px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.user-name {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
}

.edit-icon {
  font-size: 16px;
  color: #666;
  opacity: 0;
  transition: opacity 0.2s;
}

.user-name:hover .edit-icon {
  opacity: 1;
}

.error-message {
  color: #dc3545;
  font-size: 12px;
}

.error-message {
  color: #dc3545;
}

/* Thêm styles mới cho dark mode */
@media (prefers-color-scheme: dark) {
  .profile-info {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
  }

  .editable-field input::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }

  .btn-change-password {
    background-color: rgba(76, 175, 80, 0.1) !important;
    border-color: rgba(76, 175, 80, 0.6);
  }

  .btn-change-password:hover {
    background-color: rgba(76, 175, 80, 0.8) !important;
  }

  .password-inputs {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.1);
  }

  .password-input {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.1);
    color: var(--text-primary);
  }
}
</style>
