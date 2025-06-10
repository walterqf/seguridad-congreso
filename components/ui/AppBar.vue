<template>
    <v-app-bar  flat dark  :color="!darkMode ? 'cyan-darken-4' : ''" class="appBarSeguridad" >
				<v-app-bar-nav-icon variant="text" @click.stop="$emit('emit-drawer')" ></v-app-bar-nav-icon>
				<LogoPL></LogoPL><v-divider class="mx-3" inset vertical></v-divider>
				<v-toolbar-title >SEGURIDAD PL</v-toolbar-title> <p class="text-caption text-success" >
					<!-- {{ name }} -->
				</p>
				<v-slide-group show-arrows >
      <v-slide-group-item 
			v-for="(shortcut,s) in shortCuts" 
			:key="s"
			 v-if="$vuetify.display.mdAndUp"
			>
		<v-btn  @click="navigate(shortcut.path)" :prepend-icon="shortcut.icon" stacked  density="compact" size="small" :color="route.path === shortcut.path?'blue':''">
			{{ shortcut.title }}
		</v-btn>
      </v-slide-group-item>
    </v-slide-group>
				<v-spacer></v-spacer>
				<v-divider class="mx-3" inset vertical></v-divider>
				<template v-if="true">
					<ThemeToggle />
					<v-btn icon="mdi-location-exit" variant="text"  @click="navigate('auth/login')"></v-btn>
					<!-- <v-btn icon="mdi-filter" variant="text"></v-btn> -->
				</template>
				<!-- <v-btn icon="mdi-dots-vertical" variant="text"></v-btn> -->
			</v-app-bar>
</template>
<style scoped>
.appBarSeguridad{
	background: #2A7B9B;
	background: linear-gradient(90deg, #001d2f 0%, #04466e 80%, #014168 100%);
}
</style>
<script setup>
import { useDisplay } from 'vuetify'
import LogoPL from "@/components/ui/LogoPL.vue";
import ThemeToggle from "@/components/ui/ThemeToggle.vue";
defineProps([
    'darkMode','drawer'
])
const { shortCuts } = usePermisos();
const route         = useRoute();
const router        = useRouter();
const { name, mdAndDown } = useDisplay()
const navigate = (path) => { router.push(path);};
</script>
