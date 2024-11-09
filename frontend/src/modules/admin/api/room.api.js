import axiosInstance from '@/shared/utils/axios'

const roomApi = {
  // Lấy tất cả phòng
  getAllRooms: () => {
    return axiosInstance.get('/api/admin/rooms');
  },

  // Tạo phòng mới
  createRoom: (roomData) => {
    const formData = new FormData();
    formData.append('room_number', roomData.room_number);
    formData.append('room_type_id', roomData.room_type_id);
    formData.append('status', roomData.status);
    
    if (roomData.images) {
      roomData.images.forEach(image => {
        formData.append('images', image);
      });
    }

    return axiosInstance.post('/api/admin/rooms', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  // Lấy thông tin phòng theo ID
  getRoomById: (roomId) => {
    console.log('API call with room ID:', roomId); // Debug log
    if (!roomId) {
      throw new Error('Room ID is required');
    }
    return axiosInstance.get(`/api/admin/rooms/${roomId}`);
  },

  // Cập nhật thông tin phòng
  updateRoom: (roomId, roomData) => {
    // Log dữ liệu đầu vào để debug
    console.log('Input data for update:', roomData);

    const formData = new FormData();
    
    // Đảm bảo dữ liệu được chuyển đổi sang string
    formData.append('room_number', String(roomData.room_number));
    formData.append('room_type_id', String(roomData.room_type_id));
    formData.append('status', String(roomData.status));
    
    // Thêm ảnh nếu có
    if (roomData.images && roomData.images.length > 0) {
      roomData.images.forEach((image, index) => {
        formData.append(`images`, image);
      });
    }

    // Log FormData để kiểm tra
    for (let pair of formData.entries()) {
      console.log(pair[0] + ': ' + pair[1]);
    }

    return axiosInstance.put(`/api/admin/rooms/${roomId}`, formData, {
      headers: { 
        'Content-Type': 'multipart/form-data'
      }
    });
  },

  // Xóa phòng
  deleteRoom: (roomId) => {
    return axiosInstance.delete(`/api/admin/rooms/${roomId}`);
  },

  // Tìm kiếm phòng
  searchRooms: (params) => {
    return axiosInstance.get('/api/admin/rooms/search', { params });
  },

  // Kiểm tra tình trạng phòng
  checkRoomAvailability: (params) => {
    return axiosInstance.get('/api/admin/rooms/availability', { params });
  },

  // Lấy danh sách loại phòng
  getRoomTypes: () => {
    return axiosInstance.get('/api/admin/rooms/not-id/room-types');
  },

  // Lấy chi tiết loại phòng theo id
  getRoomTypeById: (roomTypeId) => {
    return axiosInstance.get(`/api/admin/rooms/room-types/${roomTypeId}`);
  },

  // Tạo loại phòng mới
  createRoomType: (roomTypeData) => {
    return axiosInstance.post('/api/admin/rooms/not-id/room-types', roomTypeData);
  },

  // Cập nhật loại phòng
  updateRoomType: (roomTypeId, roomTypeData) => {
    return axiosInstance.put(`/api/admin/rooms/room-types/${roomTypeId}`, roomTypeData);
  },

  // Xóa loại phòng
  deleteRoomType: (roomTypeId) => {
    return axiosInstance.delete(`/api/admin/rooms/room-types/${roomTypeId}`);
  },

  // Lấy danh sách tiện nghi
  getAmenities: () => {
    return axiosInstance.get('/api/admin/rooms/not-id/amenities');
  },

  // Lấy lịch sử bảo trì của phòng
  getMaintenanceLogs: (roomId) => {
    return axiosInstance.get(`/api/admin/rooms/${roomId}/maintenance`);
  },

  // Thêm log bảo trì mới
  addMaintenanceLog: (roomId, logData) => {
    return axiosInstance.post(`/api/admin/rooms/${roomId}/maintenance`, logData);
  },

  // Lấy phòng theo loại
  getRoomsByType: () => {
    return axiosInstance.get('/api/admin/rooms/by-type');
  }
};

export default roomApi;
