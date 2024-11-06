<template>
  <div id="app">
    <Header />
    <main>
      <router-view></router-view>
    </main>

    <footer>
      <p>&copy; 2024 Hotel Booking System</p>
    </footer>
  </div>
</template>

<script>
import Header from './views/Header.vue'

export default {
  name: 'App',
  components: {
    Header
  },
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
main {
  padding: 0;
}

footer {
  text-align: center;
  padding: 1rem;
  background-color: #f8f9fa;
}
</style>