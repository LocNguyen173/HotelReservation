<template>
    <div class="auth-callback">
      <p>Processing authentication...</p>
    </div>
  </template>
  
  <script>
  export default {
    name: 'AuthCallback',
    created() {
      const token = this.$route.query.token
      if (token) {
        localStorage.setItem('token', token)
        this.$router.push('/rooms')
      }
    }
  }
  </script>