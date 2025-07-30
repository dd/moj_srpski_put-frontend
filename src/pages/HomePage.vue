<template>
	<main class="p-6 max-w-4xl mx-auto">
		<h1 class="text-4xl font-bold text-center mb-4">{{ $t('title') }}</h1>

		<div class="mb-6">
			<h2 class="text-2xl font-semibold mb-3">{{ $t('pages.home.contents') }}</h2>
			<ul class="space-y-2">
				<li>
					<RouterLink :to="localeRoute('alphabet')" class="text-blue-600 hover:underline">
						🔤 {{ $t('pages.alphabet.title') }}
					</RouterLink>
				</li>
				<!-- <li>
					<RouterLink to="localeRoute('verbs-biti')" class="text-blue-600 hover:underline">
						🧠 Глагол "бити" — to be
					</RouterLink>
				</li> -->
				<!-- <li>
					<RouterLink to="localeRoute('cases')" class="text-blue-600 hover:underline">
						📘 Падежи (Cases) — Обзор
					</RouterLink>
				</li> -->
				<!-- <li>
					<RouterLink to="localeRoute('vocabulary')" class="text-blue-600 hover:underline">
						🗣️ Лексика по темам
					</RouterLink>
				</li> -->
				<!-- <li>
					<RouterLink to="localeRoute('practice')" class="text-blue-600 hover:underline">
						🎯 Упражнения
					</RouterLink>
				</li> -->
			</ul>
		</div>
	</main>
</template>


<script setup>
import { useLocaleRoute } from '@/app/providers/i18n/useLocaleRoute';


const { localeRoute } = useLocaleRoute();
</script>
