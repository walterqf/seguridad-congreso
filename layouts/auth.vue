<template>
	<VApp>
		<VMain>
			<Loader></Loader>
			<slot />
		</VMain>
	</VApp>
</template>
<script setup>
import Loader from "@/components/ui/Loader.vue";
</script>