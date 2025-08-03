import { createApp } from 'vue';
import { createPinia } from 'pinia';

import 'futility-ui/styles.base.css';
import '@/shared/styles/main.css';

import App from '@/app/App.vue';
import router from '@/app/providers/router';
import i18n from '@/app/providers/i18n';
import { useAppStore } from '@/shared/model/appStore';


const app = createApp(App);

app.use(router);
app.use(i18n);
app.use(createPinia());

const appStore = useAppStore();
appStore.loading = true;
appStore.init();
appStore.loading = false;

app.mount('#app');
