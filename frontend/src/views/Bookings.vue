<template>
    <div>
      <h1>Bookings</h1>
      <ul>
        <li v-for="booking in bookings" :key="booking.booking_id">
          <router-link :to="'/bookings/' + booking.booking_id">
            Booking ID: {{ booking.booking_id }} - Room: {{ booking.room_number }}
          </router-link>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Bookings',
    data() {
      return {
        bookings: [
          { booking_id: 1, room_number: '101' },
          { booking_id: 2, room_number: '102' },
        ],
      };
    },
  };
  </script>