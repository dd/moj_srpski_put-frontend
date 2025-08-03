<template>
	<header class="header-panel">
		<div class="hp-container" >
			<div class="hp-c-left">
				<RouterLink :to="localeRoute('home')" >
					Moj Srpski Put
				</RouterLink>
			</div>

			<div class="hp-c-right" >
				<FControlLabel>
					<FSwitch v-model="theme" />
					тема
				</FControlLabel>
				<FControlLabel>
					<FSwitch v-model="alphabet" />
					алфавит
				</FControlLabel>
				<select
					v-model="selected"
					@change="onChange"
				>
					<option
						v-for="lang in availableLocales"
						:key="lang.code"
						:value="lang.code"
					>
						{{ lang.label }}
					</option>
				</select>
			</div>
		</div>
	</header>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router';
import { computed, ref, watch } from 'vue';
import FControlLabel from 'futility-ui/forms/FControlLabel';
import FSwitch from 'futility-ui/forms/FSwitch';
import i18n, { availableLocales, loadLocaleMessages } from '@/app/providers/i18n';
import { useLocaleRoute } from '@/app/providers/i18n/useLocaleRoute';
import {
	useAppStore,
	ALPHABET_CYR,
	ALPHABET_LAT,
	SCHEME_CODE_DARK,
	SCHEME_CODE_LIGHT,
} from '@/shared/model/appStore';

const router = useRouter();
const route = useRoute();
const { localeRoute } = useLocaleRoute();
const appStore = useAppStore();

/* Theme */
const theme = computed({
	get() {
		return appStore.scheme === SCHEME_CODE_LIGHT;
	},
	set(value) {
		if (value) {
			appStore.setScheme(SCHEME_CODE_LIGHT);
		} else {
			appStore.setScheme(SCHEME_CODE_DARK);
		}
	},
});
/* End Of Theme */

/* Alphabet */
const alphabet = computed({
	get() {
		return appStore.alphabet === ALPHABET_CYR;
	},
	set(value) {
		if (value) {
			appStore.alphabet = ALPHABET_CYR;
		} else {
			appStore.alphabet = ALPHABET_LAT;
		}
	},
});
/* End Of Alphabet */

/* Locale */
const selected = ref(i18n.global.locale.value);

watch(() => i18n.global.locale.value, (newValue) => {
	selected.value = newValue;
});

async function onChange() {
	const newLocale = selected.value;
	const newParams = { ...route.params, locale: newLocale };
	await loadLocaleMessages(newLocale);
	router.push({ name: route.name, params: newParams });
	i18n.global.locale.value = newLocale;
};
/* End Of Locale */
</script>

<style>
@reference "@/shared/styles/main.css";

.header-panel {
	padding: 0;
	@apply py-3;
}

.hp-container {
	@apply layout-centering;
	display: flex;
	flex-direction: row;
	flex-wrap: nowrap;
	justify-content: space-between;
}

/* .hp-c-left {} */
/* .hp-c-right {} */
</style>
