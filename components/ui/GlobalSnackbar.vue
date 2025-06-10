<template>
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="snackbar.timeout"  variant="tonal">
      {{ snackbar.message }}
    </v-snackbar>
  </template>
  
  <script setup>
  import { useSnackbarStore } from "@/store/snackbar";
  const snackbar = useSnackbarStore();
  </script>
  