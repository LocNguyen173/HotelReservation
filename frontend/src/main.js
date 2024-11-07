import { createApp } from 'vue';
import App from './App.vue';
import router from './modules/client/router';
import Toast from './shared/plugins/toast';
import emitter from './shared/utils/eventBus';

const app = createApp(App);
app.use(router);
app.use(Toast);
app.config.globalProperties.$emitter = emitter;
app.mount('#app');