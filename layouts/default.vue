<template>
	<v-app dark :theme="darkMode ? 'dark' : 'light'">
		<Loader></Loader>
		<GlobalSnackbar />
		<v-layout>
			<AppBar :darkMode="darkMode" @emit-drawer="drawer = !drawer"></AppBar>
			<NavigateDrawer :dark-mode="darkMode" :drawer="drawer"></NavigateDrawer>
			<VMain>
				<v-container fluid>
					<slot />
				</v-container>

			</VMain>
		</v-layout>
	</v-app>
</template>
<script setup>
const GlobalSnackbar = defineAsyncComponent(() => import('@/components/ui/GlobalSnackbar.vue'));
const AppBar = defineAsyncComponent(() => import('@/components/ui/AppBar.vue'));
const NavigateDrawer = defineAsyncComponent(() => import('~/components/ui/NavigateDrawer.vue'));
const Loader = defineAsyncComponent(() => import('@/components/ui/Loader.vue'));

// import AppBar from "@/components/ui/AppBar.vue"
// import NavigateDrawer from "~/components/ui/NavigateDrawer.vue";
// import Loader from "@/components/ui/Loader.vue";
import { useLoadingStore } from "~/store/loading";
import { useAuthStore } from '~/store/auth';
// import { useSnackbarStore } from "@/store/snackbar";
// const snackbar = useSnackbarStore();
const loadingStore = useLoadingStore();
const { cargarPermisos } = usePermisos();
const auth = useAuthStore();
const drawer = ref(true);

const testSnackbar = () => {
	// loadingStore.show();
	snackbar.showSnackbar('¡Mensaje de éxito!', 'success')
}
//Modo Oscuro
const darkMode = ref(false);
onMounted(async () => {
	auth.restoreSession();
	if (auth.isAuthenticated()) await cargarPermisos(); // solo se llama una vez si está logueado
	const savedTheme = localStorage.getItem("darkMode");
	darkMode.value = savedTheme === "true";
});
//Alternar tema y guardar en LocalStorage
const toggleTheme = () => {
	darkMode.value = !darkMode.value;
	localStorage.setItem("darkMode", darkMode.value);
};
// Proveer valores globales
provide("darkMode", darkMode);
provide("toggleTheme", toggleTheme);
</script>
