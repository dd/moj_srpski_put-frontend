<template>
	<h1>{{ $t('pages.alphabet.title') }}</h1>

	<i18n-t keypath="pages.alphabet.description" tag="p" >
		<template v-slot:cyr >
			<strong>{{ $t('pages.alphabet.description_cyr') }}</strong>
		</template>
		<template v-slot:lat >
			<strong>{{ $t('pages.alphabet.description_lat') }}</strong>
		</template>
	</i18n-t>

	<div class="alphabet" >
		<div
			v-for="(letter, index) in alphabet"
			:key="letter.cyrUpper"
			class="alphabet-letter_card"
		>
			<span class="alphabet-lc-index" >{{ index + 1 }}</span>
			<span class="alphabet-lc-letter" >
				<span class="alphabet-lc-cyr" >
					<span class="alphabet-lc-char upper">{{ letter.cyrUpper }}</span>
					<span class="alphabet-lc-char lower">{{ letter.cyrLower }}</span>
				</span>
				<span class="alphabet-lc-lat" >
					<span class="alphabet-lc-char upper">{{ letter.latUpper }}</span>
					<span class="alphabet-lc-char lower">{{ letter.latLower }}</span>
				</span>
			</span>
			<span class="alphabet-lc-ipa" >
				<span class="alphabet-lc-ipa-title">ipa:</span>
				[{{ letter.ipa }}]
			</span>
			<span class="alphabet-lc-example" >
				{{ letter.example[appStore.alphabetCodeAsLocal] }}
				<span class="alphabet-lc-example-separator" >/</span>
				{{ letter.example[currentLocale] }}
			</span>
		</div>
	</div>
</template>

<script setup>
/**
 * @todo extended card for every letter on hover
 */

import { ref } from 'vue';
import { useAppStore } from '@/shared/model/appStore';
import i18n from '@/app/providers/i18n';

const appStore = useAppStore();
const currentLocale = ref(i18n.global.locale);


const alphabet = [
	{
		cyrUpper: 'А',
		cyrLower: 'а',
		latUpper: 'A',
		latLower: 'a',
		ipa: 'a',
		transcription: { ru: 'а', en: 'ah' },
		example: { 'sr-cyrl': 'авион', 'sr-latn': 'avion', ru: 'самолёт', en: 'plane' },
	},
	{
		cyrUpper: 'Б',
		cyrLower: 'б',
		latUpper: 'B',
		latLower: 'b',
		ipa: 'b',
		transcription: { ru: 'б', en: 'b' },
		example: { 'sr-cyrl': 'брат', 'sr-latn': 'brat', ru: 'брат', en: 'brother' },
	},
	{
		cyrUpper: 'В',
		cyrLower: 'в',
		latUpper: 'V',
		latLower: 'v',
		ipa: 'ʋ',
		transcription: { ru: 'в (мягкое)', en: 'v (soft)' },
		example: { 'sr-cyrl': 'вино', 'sr-latn': 'vino', ru: 'вино', en: 'wine' },
	},
	{
		cyrUpper: 'Г',
		cyrLower: 'г',
		latUpper: 'G',
		latLower: 'g',
		ipa: 'ɡ',
		transcription: { ru: 'г', en: 'g' },
		example: { 'sr-cyrl': 'град', 'sr-latn': 'grad', ru: 'город', en: 'city' },
	},
	{
		cyrUpper: 'Д',
		cyrLower: 'д',
		latUpper: 'D',
		latLower: 'd',
		ipa: 'd',
		transcription: { ru: 'д', en: 'd' },
		example: { 'sr-cyrl': 'дом', 'sr-latn': 'dom', ru: 'дом', en: 'house' },
	},
	{
		cyrUpper: 'Ђ',
		cyrLower: 'ђ',
		latUpper: 'Đ',
		latLower: 'đ',
		ipa: 'dʑ',
		transcription: { ru: 'джь', en: 'dy' },
		example: { 'sr-cyrl': 'ђак', 'sr-latn': 'đak', ru: 'ученик', en: 'pupil' },
	},
	{
		cyrUpper: 'Е',
		cyrLower: 'е',
		latUpper: 'E',
		latLower: 'e',
		ipa: 'e',
		transcription: { ru: 'э', en: 'eh' },
		example: { 'sr-cyrl': 'екран', 'sr-latn': 'ekran', ru: 'экран', en: 'screen' },
	},
	{
		cyrUpper: 'Ж',
		cyrLower: 'ж',
		latUpper: 'Ž',
		latLower: 'ž',
		ipa: 'ʒ',
		transcription: { ru: 'ж', en: 'zh' },
		example: { 'sr-cyrl': 'жена', 'sr-latn': 'žena', ru: 'женщина', en: 'woman' },
	},
	{
		cyrUpper: 'З',
		cyrLower: 'з',
		latUpper: 'Z',
		latLower: 'z',
		ipa: 'z',
		transcription: { ru: 'з', en: 'z' },
		example: { 'sr-cyrl': 'зуб', 'sr-latn': 'zub', ru: 'зуб', en: 'tooth' },
	},
	{
		cyrUpper: 'И',
		cyrLower: 'и',
		latUpper: 'I',
		latLower: 'i',
		ipa: 'i',
		transcription: { ru: 'и', en: 'ee' },
		example: { 'sr-cyrl': 'игра', 'sr-latn': 'igra', ru: 'игра', en: 'game' },
	},
	{
		cyrUpper: 'Ј',
		cyrLower: 'ј',
		latUpper: 'J',
		latLower: 'j',
		ipa: 'j',
		transcription: { ru: 'й', en: 'y' },
		example: { 'sr-cyrl': 'јабука', 'sr-latn': 'jabuka', ru: 'яблоко', en: 'apple' },
	},
	{
		cyrUpper: 'К',
		cyrLower: 'к',
		latUpper: 'K',
		latLower: 'k',
		ipa: 'k',
		transcription: { ru: 'к', en: 'k' },
		example: { 'sr-cyrl': 'књига', 'sr-latn': 'knjiga', ru: 'книга', en: 'book' },
	},
	{
		cyrUpper: 'Л',
		cyrLower: 'л',
		latUpper: 'L',
		latLower: 'l',
		ipa: 'l',
		transcription: { ru: 'л', en: 'l' },
		example: { 'sr-cyrl': 'лопта', 'sr-latn': 'lopta', ru: 'мяч', en: 'ball' },
	},
	{
		cyrUpper: 'Љ',
		cyrLower: 'љ',
		latUpper: 'Lj',
		latLower: 'lj',
		ipa: 'ʎ',
		transcription: { ru: 'ль', en: 'ly' },
		example: { 'sr-cyrl': 'љубав', 'sr-latn': 'ljubav', ru: 'любовь', en: 'love' },
	},
	{
		cyrUpper: 'М',
		cyrLower: 'м',
		latUpper: 'M',
		latLower: 'm',
		ipa: 'm',
		transcription: { ru: 'м', en: 'm' },
		example: { 'sr-cyrl': 'мајка', 'sr-latn': 'majka', ru: 'мама', en: 'mother' },
	},
	{
		cyrUpper: 'Н',
		cyrLower: 'н',
		latUpper: 'N',
		latLower: 'n',
		ipa: 'n',
		transcription: { ru: 'н', en: 'n' },
		example: { 'sr-cyrl': 'ноћ', 'sr-latn': 'noć', ru: 'ночь', en: 'night' },
	},
	{
		cyrUpper: 'Њ',
		cyrLower: 'њ',
		latUpper: 'Nj',
		latLower: 'nj',
		ipa: 'ɲ',
		transcription: { ru: 'нь', en: 'ny' },
		example: { 'sr-cyrl': 'њујорк', 'sr-latn': 'Njujork', ru: 'нью-йорк', en: 'New York' },
	},
	{
		cyrUpper: 'О',
		cyrLower: 'о',
		latUpper: 'O',
		latLower: 'o',
		ipa: 'o',
		transcription: { ru: 'о', en: 'o' },
		example: { 'sr-cyrl': 'око', 'sr-latn': 'oko', ru: 'глаз', en: 'eye' },
	},
	{
		cyrUpper: 'П',
		cyrLower: 'п',
		latUpper: 'P',
		latLower: 'p',
		ipa: 'p',
		transcription: { ru: 'п', en: 'p' },
		example: { 'sr-cyrl': 'пас', 'sr-latn': 'pas', ru: 'собака', en: 'dog' },
	},
	{
		cyrUpper: 'Р',
		cyrLower: 'р',
		latUpper: 'R',
		latLower: 'r',
		ipa: 'r',
		transcription: { ru: 'р', en: 'r (rolled)' },
		example: { 'sr-cyrl': 'река', 'sr-latn': 'reka', ru: 'река', en: 'river' },
	},
	{
		cyrUpper: 'С',
		cyrLower: 'с',
		latUpper: 'S',
		latLower: 's',
		ipa: 's',
		transcription: { ru: 'с', en: 's' },
		example: { 'sr-cyrl': 'сунце', 'sr-latn': 'sunce', ru: 'солнце', en: 'sun' },
	},
	{
		cyrUpper: 'Т',
		cyrLower: 'т',
		latUpper: 'T',
		latLower: 't',
		ipa: 't',
		transcription: { ru: 'т', en: 't' },
		example: { 'sr-cyrl': 'тата', 'sr-latn': 'tata', ru: 'папа', en: 'dad' },
	},
	{
		cyrUpper: 'Ћ',
		cyrLower: 'ћ',
		latUpper: 'Ć',
		latLower: 'ć',
		ipa: 'tɕ',
		transcription: { ru: 'ть', en: 'ty' },
		example: { 'sr-cyrl': 'ћирилица', 'sr-latn': 'ćirilica', ru: 'кириллица', en: 'Cyrillic' },
	},
	{
		cyrUpper: 'У',
		cyrLower: 'у',
		latUpper: 'U',
		latLower: 'u',
		ipa: 'u',
		transcription: { ru: 'у', en: 'oo' },
		example: { 'sr-cyrl': 'улица', 'sr-latn': 'ulica', ru: 'улица', en: 'street' },
	},
	{
		cyrUpper: 'Ф',
		cyrLower: 'ф',
		latUpper: 'F',
		latLower: 'f',
		ipa: 'f',
		transcription: { ru: 'ф', en: 'f' },
		example: { 'sr-cyrl': 'филм', 'sr-latn': 'film', ru: 'фильм', en: 'film' },
	},
	{
		cyrUpper: 'Х',
		cyrLower: 'х',
		latUpper: 'H',
		latLower: 'h',
		ipa: 'x',
		transcription: { ru: 'х', en: 'kh' },
		example: { 'sr-cyrl': 'хлеб', 'sr-latn': 'hleb', ru: 'хлеб', en: 'bread' },
	},
	{
		cyrUpper: 'Ц',
		cyrLower: 'ц',
		latUpper: 'C',
		latLower: 'c',
		ipa: 'ts',
		transcription: { ru: 'ц', en: 'ts' },
		example: { 'sr-cyrl': 'цвет', 'sr-latn': 'cvet', ru: 'цветок', en: 'flower' },
	},
	{
		cyrUpper: 'Ч',
		cyrLower: 'ч',
		latUpper: 'Č',
		latLower: 'č',
		ipa: 'tʃ',
		transcription: { ru: 'ч', en: 'ch' },
		example: { 'sr-cyrl': 'час', 'sr-latn': 'čas', ru: 'час', en: 'hour' },
	},
	{
		cyrUpper: 'Џ',
		cyrLower: 'џ',
		latUpper: 'Dž',
		latLower: 'dž',
		ipa: 'dʒ',
		transcription: { ru: 'дж', en: 'j' },
		example: { 'sr-cyrl': 'џем', 'sr-latn': 'džem', ru: 'джем', en: 'jam' },
	},
	{
		cyrUpper: 'Ш',
		cyrLower: 'ш',
		latUpper: 'Š',
		latLower: 'š',
		ipa: 'ʃ',
		transcription: { ru: 'ш', en: 'sh' },
		example: { 'sr-cyrl': 'школа', 'sr-latn': 'škola', ru: 'школа', en: 'school' },
	},
];
</script>

<style>
@reference '@/shared/styles/main.css';

.alphabet {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
	@apply gap-x-4;
	@apply gap-y-6;
}

.alphabet-letter_card {
	position: relative;
	display: flex;
    flex-direction: column;
	@apply pt-4;
	@apply gap-2;
	z-index: 0;
}

.alphabet-lc-index {
	position: absolute;
	top: -5px;
	right: var(--spacing-3);
	opacity: 0.3;
	@apply text-gray-200 dark:text-gray-800;
	line-height: 1em;
	z-index: -1;
	font-weight: 700;
	font-size: 8.5rem;
	font-size: 10.6rem;
}

.alphabet-lc-letter {
	display: flex;
	@apply gap-4;
	margin-left: -5px;
}

.alphabet-lc-cyr,
.alphabet-lc-lat {
	@apply text-7xl;
	font-weight: 700;
	letter-spacing: 20px;
	line-height: 0.8em;

	.alphabet-lc-char {
		letter-spacing: -2px;
	}
}

.alphabet-lc-cyr {
	@apply text-gray-600 dark:text-gray-400;
}

.alphabet-lc-lat {
	@apply text-gray-400 dark:text-gray-600;
}

.alphabet-lc-ipa {
	@apply text-xl;
}

.alphabet-lc-ipa-title {
	@apply text-gray-300 dark:text-gray-800;
}

.alphabet-lc-example {
	@apply text-xl;
}
.alphabet-lc-example-separator {
	@apply text-gray-300 dark:text-gray-700;
}
</style>
