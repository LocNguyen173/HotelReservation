import { createApp } from 'vue';
import App from './App.vue';
import router from './shared/router';
import Toast from './shared/plugins/toast';
import emitter from './shared/utils/eventBus';
import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import '@assets/admin.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap'
import clickOutside from '@/shared/utils/click-outside'


const app = createApp(App);
const vuetify = createVuetify()
app.use(router);
app.use(Toast);
app.use(vuetify);
app.directive('click-outside', clickOutside);
app.config.globalProperties.$emitter = emitter;
app.mount('#app');