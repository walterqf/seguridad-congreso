<template>
  <v-navigation-drawer :rail="drawer"  elevation="7" :width="300"  expand-on-hover >
    <!-- <p v-if="auth.getNickname">Welcome, {{ auth.getNickname }}!</p> -->
     {{  }}
    <v-list-item v-show="auth.getNickname" :prepend-avatar="auth.getFotografia" 
    :title="auth.getNickname" nav>
      <template v-slot:append>
        <v-menu>
          <template v-slot:activator="{ props }">
            <v-btn icon="mdi-dots-vertical" variant="text" v-bind="props"></v-btn>
          </template>
          <v-list>
            <v-list-item>
              <v-list-item-title> Ver mi perfil</v-list-item-title>
            </v-list-item>
            <v-list-item>
              <v-list-item-title> Salir</v-list-item-title>
            </v-list-item>
          </v-list>

          
        </v-menu>
      </template>
    </v-list-item>
    <v-divider></v-divider>
    <v-skeleton-loader v-if="!permisos" type="list-item-two-line, list-item-three-line" v-for="n in 3">
    </v-skeleton-loader>
    <v-list>
      <TreeMenu :menu-items="permisos" />
    </v-list>
  </v-navigation-drawer>
</template>
<script setup>
import TreeMenu from '~/components/ui/TreeMenu.vue'
import { useAuthStore } from '~/store/auth';  
defineProps([
  'drawer', 'darkMode'
])
const { permisos } = usePermisos();
const auth = useAuthStore();
</script>