<template>
     <!-- <img
  :width="300"
  aspect-ratio="16/9"
  cover
  src="icons/logo-congreso-02.png"
></img> -->
  <div class="container">
    <!-- Logo centrado -->
    <!-- <img src="/images/logoPL2.png" alt="Logo" class="logo" /> -->
    <img src="/static/images/logo-congreso-03.png" alt="Logo" class="logo" />
    <!-- Código estándar de Nuxt para manejar errores -->
    <h1 class="text-h1 font-weight-bold text-primary">{{ error.statusCode }}</h1>
    <p class=" text-plSecundary">{{ error.message || 'Ocurrió un error' }}</p>

    <NuxtLink to="/">
      <v-btn color="primary" size="large"   variant="outlined">Volver al inicio</v-btn>
    </NuxtLink>
  </div>
</template>

<script setup>
defineProps({ error: Object });
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  height: 100vh;
}

.logo {
  max-width: 150px;
  margin-bottom: 20px;
}
</style>
