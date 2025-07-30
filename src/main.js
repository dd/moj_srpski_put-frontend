import { createApp } from 'vue';
import { createPinia } from 'pinia';

import '@/shared/styles/main.css';

import App from '@/app/App.vue';
import router from '@/app/providers/router';
import i18n from '@/app/providers/i18n';


const app = createApp(App);

app.use(router);
app.use(i18n);
app.use(createPinia());

app.mount('#app');
