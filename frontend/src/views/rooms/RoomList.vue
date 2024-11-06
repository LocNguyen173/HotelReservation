<template>
    <div class="room-list">
      <h1>Available Rooms</h1>
      <div class="rooms-container">
        <!-- Room list will be displayed here -->
        <p>Loading rooms...</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'RoomList',
    data() {
      return {
        rooms: []
      }
    }
  }
  </script>
  
  <style scoped>
  .room-list {
    padding: 20px;
  }
  
  .rooms-container {
    margin-top: 20px;
  }
  </style>