import { createApp } from 'vue';
import App from './App.vue';
import router from './shared/router';
import Toast from './shared/plugins/toast';
import emitter from './shared/utils/eventBus';
import { createVuetify } from 'vuetify';
import 'vuetify/styles';
import '@assets/admin.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap';
import clickOutside from '@/shared/utils/click-outside';
import { setupMockApi } from '@/shared/mock/mockApi';
// import VueDatePicker from '@vuepic/vue-datepicker';
// import '@vuepic/vue-datepicker/dist/main.css'
import 'sweetalert2/dist/sweetalert2.min.css';
import { createPinia } from 'pinia';

setupMockApi();

const app = createApp(App);
const vuetify = createVuetify();
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(Toast, {
  position: 'top-right',
  timeout: 3000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: true,
  draggablePercent: 0.6,
  showCloseButtonOnHover: false,
  hideProgressBar: true,
  closeButton: 'button',
  icon: true,
  rtl: false
});
app.use(vuetify);

app.directive('click-outside', clickOutside);
app.config.globalProperties.$emitter = emitter;
app.mount('#app');
