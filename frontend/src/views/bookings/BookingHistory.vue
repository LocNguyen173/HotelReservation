<template>
    <div class="booking-history">
      <h1>My Bookings</h1>
      <div class="bookings-container">
        <!-- Booking history will be displayed here -->
        <p>Loading bookings...</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'BookingHistory',
    data() {
      return {
        bookings: []
      }
    }
  }
  </script>