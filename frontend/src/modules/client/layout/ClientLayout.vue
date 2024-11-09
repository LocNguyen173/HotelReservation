<template>
    <div class="client-layout" @click="testClick">
      <Header />
      <main>
        <router-view></router-view>
      </main>
      <Footer />
    </div>
  </template>
  
  <script>

import Header from '../components/layout/Header.vue'
import Footer from '../components/layout/Footer.vue'

console.log('Header import:', !!Header)
console.log('Footer import:', !!Footer)

export default {
  name: 'ClientLayout',
  components: {
    Header,
    Footer
  }
}
</script>
  
  <style scoped>
  .client-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  main {
    flex: 1;
  }
  
  @media (max-width: 768px) {
    main {
      padding-top: 60px;
    }
  }
  </style>