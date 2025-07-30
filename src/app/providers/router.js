import { createRouter, createWebHistory } from 'vue-router';
import i18n, { localeMap, loadLocaleMessages, defaultLanguage } from '@/app/providers/i18n';


const rawRoutes = [
	{
		path: '',
		name: 'Home',
		component: () => import('@/pages/HomePage.vue'),
	},
	{
		path: 'alphabet',
		name: 'Alphabet',
		component: () => import('@/pages/AlphabetPage.vue'),
	},
];

const supportedLocales = Object.keys(localeMap)

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: `/:locale(${supportedLocales.join('|')})`,
			children: rawRoutes,
		},
		{
			/* редирект на дефолтный язык */
			path: '/',
			redirect: `/${defaultLanguage}`,
		},
		{
			path: '/:pathMatch(.*)*',
			redirect: (to) => {
				return `/${defaultLanguage}/${to.params.pathMatch}`;
			},
		},
	],
});

router.beforeEach(async (to, from, next) => {
	/* Загрузка выбранной локали */
	const urlLocale = to.params.locale?.toString().toLowerCase();
	const targetLocale = localeMap[urlLocale] || defaultLanguage;
	await loadLocaleMessages(targetLocale);
	/* Переключение на выбранную локаль */
	i18n.global.locale.value = targetLocale;

	next();
})

export default router;
