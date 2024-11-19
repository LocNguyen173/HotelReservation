<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      isLoggedIn: false
    };
  },
  created() {
    this.isLoggedIn = !!localStorage.getItem('token');
  },
  methods: {
    loginWithGoogle() {
      window.location.href = 'http://localhost:3000/api/auth/google';
    },
    logout() {
      localStorage.removeItem('token');
      this.isLoggedIn = false;
      this.$router.push('/');
    }
  }
};
</script>

<style>
main {
  padding: 0;
}
</style>
