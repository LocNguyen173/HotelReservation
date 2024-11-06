<template>
  <div id="app">
    <nav class="navbar">
      <router-link to="/">Home</router-link>
      <router-link to="/rooms">Rooms</router-link>
      <router-link v-if="isLoggedIn" to="/bookings">My Bookings</router-link>
      <button v-if="!isLoggedIn" @click="loginWithGoogle">Login with Google</button>
      <button v-else @click="logout">Logout</button>
    </nav>
    
    <main>
      <router-view></router-view>
    </main>

    <footer>
      <p>&copy; 2024 Hotel Booking System</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      isLoggedIn: false
    }
  },
  created() {
    this.isLoggedIn = !!localStorage.getItem('token')
  },
  methods: {
    loginWithGoogle() {
      window.location.href = 'http://localhost:3000/api/auth/google'
    },
    logout() {
      localStorage.removeItem('token')
      this.isLoggedIn = false
      this.$router.push('/')
    }
  }
}
</script>

<style>
.navbar {
  padding: 1rem;
  background-color: #f8f9fa;
  display: flex;
  gap: 1rem;
}

.navbar a {
  text-decoration: none;
  color: #333;
}

main {
  padding: 2rem;
}

footer {
  text-align: center;
  padding: 1rem;
  background-color: #f8f9fa;
}
</style>