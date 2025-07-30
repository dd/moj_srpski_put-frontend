import { createI18n } from 'vue-i18n';


export const defaultLanguage = import.meta.env.VITE_DEFAULT_LANGUAGE || 'ru';

const i18n = createI18n({
	legacy: false,
	locale: defaultLanguage,
	fallbackLocale: import.meta.env.VITE_FALLBACK_LANGUAGE || 'en',
	messages: {
		[defaultLanguage]: {},
	},
});


export default i18n;

export const availableLocales = [
	{
		code: 'ru',
		label: 'Русский',
		labelWithFlag: '🇷🇺 Русский',
	},
	{
		code: 'en',
		label: 'English',
		labelWithFlag: '🇬🇧 English',
	},
	{
		code: 'sr-cyrl',
		label: 'Српски (ћирилица)',
		labelWithFlag: '🇷🇸 Српски (ћирилица)',
	},
	{
		code: 'sr-latn',
		label: 'Srpski (latinica)',
		labelWithFlag: '🇷🇸 Srpski (latinica)',
	},
];

export const availableLocalesCodes = availableLocales.map(locale => locale.code);

const loadedLanguages = new Set();

export async function loadLocaleMessages(locale) {
	if (loadedLanguages.has(locale)) return;

	const messages = await import(/* @vite-ignore */ `./translates/${locale}.js`);

	if (!loadedLanguages.has(i18n.global.fallbackLocale)) {
		i18n.global.setLocaleMessage(i18n.global.fallbackLocale, messages.default);
		loadedLanguages.add(i18n.global.fallbackLocale);
	}

	i18n.global.setLocaleMessage(locale, messages.default);
	loadedLanguages.add(locale);
};
