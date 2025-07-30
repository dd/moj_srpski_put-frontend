<template>
	<footer class="footer-panel" >
		<div class="fp-container" >
			<div class="fp-copy" >©&nbsp;2025&nbsp;Moj Srbski Put.</div>
		</div>
	</footer>
</template>

<script setup ></script>

<style>
@reference "@/shared/styles/main.css";

.footer-panel {
	@apply text-gray-200;

	.fp-container {
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		justify-content: space-between;
		align-items: center;

		@apply py-4;
		@apply layout-centering;
	}
}
</style>
