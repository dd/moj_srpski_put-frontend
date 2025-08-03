import { defineStore } from 'pinia';
import { useStorage } from '@vueuse/core';

// import { makeBreadcrumbs } from '@/components/organisms/BreadCrumbs/utils';

export const LAYOUT_EMPTY = 'empty';
export const LAYOUT_DEFAULT = 'default';

// export const SCROLL_DIRECTION_DOWN = 'downward';
// export const SCROLL_DIRECTION_UP = 'upward';
// export const NO_BREADCRUMBS = '__without__';

export const SCHEME_CODE_AUTO = 'auto';
export const SCHEME_CODE_DARK = 'dark';
export const SCHEME_CODE_LIGHT = 'light';

export const ALPHABET_CYR = 'cyr';
export const ALPHABET_LAT = 'lat';

const _parseScheme = (value) => {
	if (value === SCHEME_CODE_DARK || value === SCHEME_CODE_LIGHT) {
		return value;
	}

	if (value != SCHEME_CODE_AUTO) {
		console.warn(`Неизвестный тип цветовой схемы: '${value}'.`);
	}

	if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
		return SCHEME_CODE_DARK;
	}

	return SCHEME_CODE_LIGHT;
};

export const useAppStore = defineStore('application', {
	state: () => {
		return {
			// baseUrl: null,
			// logoutUrl: null,
			// siteUrl: null,
			layout: LAYOUT_DEFAULT,
			layoutDefaultMainComponent: 'main',
			layoutDefaultMainClasses: [ 'ld-content', 'ld-centered' ],
			// navigationMenu: [],
			// breadcrumbs: NO_BREADCRUMBS,
			// scrollDirection: null,
			loading: true,
			// scheme: null,
			scheme: useStorage('msp_dashboard-scheme', SCHEME_CODE_LIGHT),
			alphabet: useStorage('msp_dashboard-alphabet', ALPHABET_CYR),
		};
	},

	getters: {
		alphabetCodeAsLocal(state) {
			if (state.alphabet === ALPHABET_LAT) {
				return 'sr-latn';
			}

			return 'sr-cyrl';
		},
	},

	actions: {
		/**
		 * Инициализация приложения:
		 *
		 *   [x] Устанавливает схему приложения;
		 */
		init() {
			this.setScheme(this.scheme);
		},

		// /**
		//  * Method to simplify specifying breadcrumbs.
		//  *
		//  * Just reduces the count of imports in your components.
		//  */
		// setBreadcrumbs(rawBreadcrumbs=[], route) {
		// 	this.breadcrumbs = makeBreadcrumbs(this.baseUrl, rawBreadcrumbs, route);
		// },

		/**
		 * Метод для установки цветовой схемы страницы.
		 */
		setScheme(scheme) {
			this.scheme = scheme;

			if (_parseScheme(scheme) === SCHEME_CODE_DARK) {
				document.documentElement.classList.add(SCHEME_CODE_DARK);
				document.documentElement.classList.remove(SCHEME_CODE_LIGHT);

			} else {
				document.documentElement.classList.remove(SCHEME_CODE_DARK);
				document.documentElement.classList.add(SCHEME_CODE_LIGHT);
			}
		},
	},
});

// export default {
// 	namespaced: true,

// 	state: {
// 		// scrollPosition: window.pageYOffset,
// 		// scrollDirection: null,
// 		// bodySize: [ window.innerWidth, window.innerHeight ],
// 		// navigationMenu: [],
// 		// headerPanelHeight: 0,
// 		// breadcrumbs: NO_BREADCRUMBS,
// 		// orderPopupIsOpened: false,
// 		// baseUrl: null,
// 		// logoutUrl: null,
// 		// siteUrl: null,
// 		// layout: 'default',
// 		// language: navigator.language || navigator.userLanguage,
// 	},

// 	mutations: {
// 		// setScrollPosition(state, position) {
// 		// 	state.scrollDirection = position > state.scrollPosition ? SCROLL_DIRECTION_DOWN : SCROLL_DIRECTION_UP;
// 		// 	state.scrollPosition = position;
// 		// },

// 		// setWindowSize(state, size) {
// 		// 	state.bodySize = size;
// 		// },

// 		// setNavigationMenu(state, newMenu) {
// 		// 	state.navigationMenu = newMenu;
// 		// },

// 		// setHeaderPanelHeight(state, size) {
// 		// 	state.headerPanelHeight = size;
// 		// },

// 		// setBreadcrumbs(state, newBreadcrumbs) {
// 		// 	state.breadcrumbs = newBreadcrumbs;
// 		// },

// 		// setLayout(state, newLayout) {
// 		// 	state.layout = newLayout;
// 		// },

// 		// openOrderPopup(state) {
// 		// 	state.orderPopupIsOpened = true;
// 		// },

// 		// closeOrderPopup(state) {
// 		// 	state.orderPopupIsOpened = false;
// 		// },

// 		// setBaseUrl(state, url) {
// 		// 	state.baseUrl = url;
// 		// },

// 		// setLogoutUrl(state, url) {
// 		// 	state.logoutUrl = url;
// 		// },

// 		// setSiteUrl(state, url) {
// 		// 	state.siteUrl = url;
// 		// },
// 	},
// };
