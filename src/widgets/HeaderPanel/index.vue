<template>
	<header class="flex items-center justify-between px-6 py-4 bg-white shadow sticky top-0 z-50">
		<RouterLink
			:to="localeRoute('home')"
			class="text-xl font-bold text-blue-600"
		>
			Moj Srpski Put
		</RouterLink>

		<div class="relative">
			<select
				v-model="selected"
				class="border border-gray-300 rounded px-3 py-1 text-sm bg-white cursor-pointer"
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
	</header>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router';
import { computed, ref, watch } from 'vue';
import i18n, { availableLocales, loadLocaleMessages } from '@/app/providers/i18n';
import { useLocaleRoute } from '@/app/providers/i18n/useLocaleRoute';

const router = useRouter();
const route = useRoute();
const { localeRoute } = useLocaleRoute();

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
</script>
