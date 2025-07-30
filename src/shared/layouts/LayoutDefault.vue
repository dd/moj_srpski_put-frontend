<template>
	<div class="layout-default" >
		<HeaderPanel />
		<component v-if="mainComponent" :is="mainComponent" :class="mainClasses" >
			<!-- <BreadCrumbs
				v-if="breadcrumbs !== NO_BREADCRUMBS"
				:items="breadcrumbs"
			/> -->
			<slot />
		</component>
		<template v-else >
			<!-- <BreadCrumbs
				v-if="breadcrumbs !== NO_BREADCRUMBS"
				:items="breadcrumbs"
			/> -->
			<slot />
		</template>
		<FooterPanel />
	</div>
</template>


<script setup>
import { computed, defineAsyncComponent } from 'vue';

// let BreadCrumbs = defineAsyncComponent(() => import('@/components/organisms/BreadCrumbs'));
import HeaderPanel from '@/widgets/HeaderPanel/index.vue';
import FooterPanel from '@/widgets/FooterPanel.vue';
// import { NO_BREADCRUMBS, useAppStore } from '@/shared/model/appStore';
import { useAppStore } from '@/shared/model/appStore';


defineOptions({ name: 'LayoutDefault' });
const appStore = useAppStore();


// let breadcrumbs = computed(() => appStore.breadcrumbs);
let mainComponent = computed(() => appStore.layoutDefaultMainComponent);
let mainClasses = computed(() => appStore.layoutDefaultMainClasses);
// let baseUrl = computed(() => appStore.baseUrl);
// let logoutUrl = computed(() => appStore.logoutUrl);
// let siteUrl = computed(() => appStore.siteUrl);
</script>
