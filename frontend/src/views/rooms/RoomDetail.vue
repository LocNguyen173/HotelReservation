<template>
    <div class="room-detail">
      <h1>Room Details</h1>
      <div v-if="room">
        <!-- Room details will be displayed here -->
        <p>Room details loading...</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'RoomDetail',
    data() {
      return {
        room: null
      }
    }
  }
  </script>