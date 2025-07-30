import { computed } from 'vue';
import i18n from '@/app/providers/i18n';


export function useLocaleRoute() {
	const locale = computed(() => i18n.global.locale.value);

	function localeRoute(name, params = {}) {
		return {
			name,
			params: {
				locale: locale.value,
				...params,
			},
		}
	}

	return { localeRoute, locale };
};
