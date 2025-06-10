<template>
  <v-card class="mx-auto" :prepend-icon="dataState?.icon" subtitle="Proceso y gestion " width="1200">
    <template v-slot:title class="bg-error">
      <span class="font-weight-black text-purple">{{ dataState?.title }}</span>
    </template>
    <v-card-text class="bg-white pt-4">
    </v-card-text>
    <v-divider class="mx-4 mb-1"></v-divider>
    <v-card-title>Acciones permitidos</v-card-title>
    <template v-for="permiso in dataState?.permisos" :key="permiso">
      <v-col class="text-center" cols="12">
        <v-btn variant="tonal" size="x-large" :color="permiso.color"
          @click="mostrarMensaje(permiso.title, permiso.color)">
          <v-icon>{{ permiso.icon }}</v-icon>
          {{ permiso.title }}
        </v-btn>
      </v-col>
    </template>
    <v-card-actions>
      <v-btn to="/" class="text-none mb-4" color="indigo-darken-3" size="x-large"
        variant="flat" block >
        <v-icon size="x-large"> mdi-keyboard-backspace</v-icon>Regresar
      </v-btn>
    </v-card-actions>
  </v-card>
</template>
<script setup>
const dataState = useState('dataState')
</script>