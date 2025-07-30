import { createRouter, createWebHistory } from 'vue-router';
import i18n, { availableLocalesCodes, loadLocaleMessages, defaultLanguage } from '@/app/providers/i18n';


const rawRoutes = [
	{
		path: '',
		name: 'home',
		component: () => import('@/pages/HomePage.vue'),
	},
	{
		path: 'alphabet',
		name: 'alphabet',
		component: () => import('@/pages/AlphabetPage.vue'),
	},
];

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: `/:locale(${availableLocalesCodes.join('|')})`,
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
	const urlLocale = to.params.locale?.toString();
	let actualLocale = urlLocale.toLowerCase();
	if (!availableLocalesCodes.includes(actualLocale)) {
		actualLocale = defaultLanguage;
	}
	/* Редирект на правильную локаль */
	if (urlLocale != actualLocale) {
		next({
			name: to.name,
			params: {
				...to.params,
				locale: actualLocale,
			},
			query: to.query,
		});
		return;
	}
	/* Загрузка выбранной локали */
	await loadLocaleMessages(urlLocale);
	/* Переключение на выбранную локаль */
	i18n.global.locale.value = urlLocale;

	next();
});

export default router;
