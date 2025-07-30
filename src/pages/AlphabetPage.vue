<template>
	<main class="p-6 max-w-4xl mx-auto">
		<h1 class="text-3xl font-bold mb-4">{{ $t("pages.alphabet.title") }}</h1>
		<p class="mb-6 text-gray-700">
			Сербский язык использует два алфавита: <strong>кириллицу</strong> и <strong>латиницу</strong>. Они полностью соответствуют друг другу.
		</p>

		<table class="w-full border border-gray-300">
			<thead class="bg-gray-100">
				<tr>
					<th class="p-2">Кириллица</th>
					<th class="p-2">Латиница</th>
					<th class="p-2">Пример</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="(letter, index) in alphabet" :key="index" class="border-t">
					<td class="p-2 text-center font-semibold">{{ letter.cyr }}</td>
					<td class="p-2 text-center">{{ letter.lat }}</td>
					<td class="p-2">{{ letter.example.rs }} — <em>{{ letter.example.ru }}</em></td>
				</tr>
			</tbody>
		</table>
	</main>
</template>

<script setup>
const alphabet = [
	{ cyr: 'А', lat: 'A', example: { rs: 'авион', ru: 'самолёт' } },
	{ cyr: 'Б', lat: 'B', example: { rs: 'брдо', ru: 'холм' } },
	{ cyr: 'В', lat: 'V', example: { rs: 'вода', ru: 'вода' } },
	{ cyr: 'Г', lat: 'G', example: { rs: 'гора', ru: 'гора' } },
	{ cyr: 'Д', lat: 'D', example: { rs: 'дом', ru: 'дом' } },
	{ cyr: 'Ђ', lat: 'Đ', example: { rs: 'ђак', ru: 'ученик' } },
	{ cyr: 'Е', lat: 'E', example: { rs: 'елка', ru: 'ёлка' } },
	{ cyr: 'Ж', lat: 'Ž', example: { rs: 'жаба', ru: 'лягушка' } },
	{ cyr: 'З', lat: 'Z', example: { rs: 'зора', ru: 'рассвет' } },
	{ cyr: 'И', lat: 'I', example: { rs: 'игра', ru: 'игра' } },
	{ cyr: 'Ј', lat: 'J', example: { rs: 'јело', ru: 'блюдо' } },
	{ cyr: 'К', lat: 'K', example: { rs: 'књига', ru: 'книга' } },
	{ cyr: 'Л', lat: 'L', example: { rs: 'лопта', ru: 'мяч' } },
	{ cyr: 'Љ', lat: 'Lj', example: { rs: 'љубав', ru: 'любовь' } },
	{ cyr: 'М', lat: 'M', example: { rs: 'мама', ru: 'мама' } },
	{ cyr: 'Н', lat: 'N', example: { rs: 'ноћ', ru: 'ночь' } },
	{ cyr: 'Њ', lat: 'Nj', example: { rs: 'њега', ru: 'уход' } },
	{ cyr: 'О', lat: 'O', example: { rs: 'око', ru: 'глаз' } },
	{ cyr: 'П', lat: 'P', example: { rs: 'пас', ru: 'пёс' } },
	{ cyr: 'Р', lat: 'R', example: { rs: 'рука', ru: 'рука' } },
	{ cyr: 'С', lat: 'S', example: { rs: 'сунце', ru: 'солнце' } },
	{ cyr: 'Т', lat: 'T', example: { rs: 'тата', ru: 'папа' } },
	{ cyr: 'Ћ', lat: 'Ć', example: { rs: 'ћуп', ru: 'кувшин' } },
	{ cyr: 'У', lat: 'U', example: { rs: 'улица', ru: 'улица' } },
	{ cyr: 'Ф', lat: 'F', example: { rs: 'филм', ru: 'фильм' } },
	{ cyr: 'Х', lat: 'H', example: { rs: 'хлеб', ru: 'хлеб' } },
	{ cyr: 'Ц', lat: 'C', example: { rs: 'цена', ru: 'цена' } },
	{ cyr: 'Ч', lat: 'Č', example: { rs: 'чаша', ru: 'стакан' } },
	{ cyr: 'Џ', lat: 'Dž', example: { rs: 'џем', ru: 'варенье' } },
	{ cyr: 'Ш', lat: 'Š', example: { rs: 'школа', ru: 'школа' } }
];
</script>

<style scoped>
table {
	border-collapse: collapse;
}
th, td {
	border: 1px solid #ccc;
}
</style>
