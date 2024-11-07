<template>
    <div>
      <h1>Booking Details</h1>
      <div v-if="booking">
        <p>Booking ID: {{ booking.booking_id }}</p>
        <p>Room: {{ booking.room_number }}</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'BookingDetails',
    data() {
      return {
        booking: null,
      };
    },
    created() {
      const bookingId = this.$route.params.id;
      this.booking = { booking_id: bookingId, room_number: '101' }; // Dữ liệu mẫu
    },
  };
  </script>