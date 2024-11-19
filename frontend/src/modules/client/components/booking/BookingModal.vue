<template>
  <div>
    <div v-if="bookingStore.loading">Loading...</div>
    <div v-else>
      <div v-for="booking in bookingStore.filteredBookings(currentStatus)" 
           :key="booking.booking_id"
           class="booking-item"
      >
        <h3>Booking #{{ booking.booking_id }}</h3>
        <p>Room: {{ booking.room_number }}</p>
        <p>Status: {{ booking.booking_status }}</p>
        <p>Total: {{ booking.total_price }}</p>
        
        <button 
          v-if="booking.can_cancel"
          @click="handleCancel(booking.booking_id)"
        >
          Cancel Booking
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useBookingStore } from '@/modules/client/store/booking'
import { onMounted, ref } from 'vue'

const bookingStore = useBookingStore()
const currentStatus = ref('all')

onMounted(async () => {
  await bookingStore.getMyBookings()
})

const handleCancel = async (bookingId) => {
  const result = await bookingStore.cancelBooking(bookingId)
  if (result.success) {
    this.$toast.success('Hủy đặt phòng thành công')
  } else {
    this.$toast.error(result.error)
  }
}
</script>