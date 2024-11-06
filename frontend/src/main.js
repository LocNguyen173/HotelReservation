import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import Toast from './plugins/toast';
import emitter from './utils/eventBus';

const app = createApp(App);
app.use(router);
app.use(Toast);
app.config.globalProperties.$emitter = emitter;
app.mount('#app');