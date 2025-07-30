<template>
	<component :is="mainComponent" :class="mainClasses" ><slot /></component>
</template>


<script setup >
import { computed } from 'vue';
import { useAppStore } from '@/shared/model/appStore';

defineOptions({ name: 'LayoutEmpty' });
let appStore = useAppStore();

let mainComponent = computed(() => appStore.layoutDefaultMainComponent || 'div');
let mainClasses = computed(() => appStore.layoutDefaultMainClasses);
</script>
