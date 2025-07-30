<template>
	<main class="p-6 max-w-4xl mx-auto">
		<h1 class="text-4xl font-bold text-center mb-4">Moj Srpski Put</h1>
		<p class="text-center text-lg text-gray-600 mb-8">
			Твой путь в изучении сербского языка — шаг за шагом, с любовью к структуре и смыслу.
		</p>

		<div class="mb-6">
			<h2 class="text-2xl font-semibold mb-3">Оглавление</h2>
			<ul class="space-y-2">
				<li>
					<RouterLink :to="{ name: 'Alphabet' }" class="text-blue-600 hover:underline">
						🔤 Алфавит: Кириллица и латиница
					</RouterLink>
				</li>
				<!-- <li>
					<RouterLink to="/verbs/biti" class="text-blue-600 hover:underline">
						🧠 Глагол "бити" — to be
					</RouterLink>
				</li> -->
				<!-- <li>
					<RouterLink to="/cases" class="text-blue-600 hover:underline">
						📘 Падежи (Cases) — Обзор
					</RouterLink>
				</li> -->
				<!-- <li>
					<RouterLink to="/vocabulary" class="text-blue-600 hover:underline">
						🗣️ Лексика по темам
					</RouterLink>
				</li> -->
				<!-- <li>
					<RouterLink to="/practice" class="text-blue-600 hover:underline">
						🎯 Упражнения
					</RouterLink>
				</li> -->
			</ul>
		</div>
	</main>
</template>


<script setup></script>
