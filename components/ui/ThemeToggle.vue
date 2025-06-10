<template>
    <v-btn icon @click="toggleTheme">
        <v-icon>{{ darkMode ? "mdi-weather-sunny" : "mdi-weather-night" }}</v-icon>
    </v-btn>
</template>
<script setup>
const darkMode    = inject("darkMode");
const toggleTheme = inject("toggleTheme");
</script>
