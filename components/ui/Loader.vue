<template>
  <div v-if="loadingStore.isLoading" class="dialog-overlay">
    <div class="dialog-content">
      <div class="loader-container">
        <div class="loader"></div>
        <div class="logo-container">
          <img src="/static/images/logo-congreso-03.png" alt="Logo" class="logo" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useLoadingStore } from "@/store/loading";
const loadingStore = useLoadingStore();
</script>
<style>
.igmLogo {
  height: 90px;
  width: 90px;
  transform: rotateY(560deg);
  animation: turn 5.5s ease-out forwards 1s;
}
@keyframes turn {
  100% {
    transform: rotateY(0deg);
  }
}
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  /* Fondo oscuro semi-transparente */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10000 !important;
  /* Asegura que esté sobre otros elementos */
}

.dialog-content {
  background-color: transparent;
  /* Fondo transparente para el contenido */
}

.loader-container {
  position: relative;
  width: 250px;
  /* Tamaño del contenedor */
  height: 250px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.loader {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 8px solid #ffffff;
  /* Color y grosor del borde */
  border-top-color: #dfaa0e;
  /* Color del borde superior */
  animation: spin 1s linear infinite;
  /* Animación de giro */
}

.logo-container {
  width: 200px;
  /* Tamaño del contenedor del logo */
  height: 200px;
  border-radius: 50%;
  /* Bordes redondeados para forma circular */
  overflow: hidden;
  /* Ocultar cualquier contenido que sobresalga del contenedor */
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  /* Fondo blanco del contenedor */
}

.logo {
  width: 140px;
  /* Tamaño del logo */
  height: auto;
  /* Mantener la proporción */
  object-fit: contain;
  /* Ajuste la imagen para cubrir el contenedor */
  transform: rotateY(560deg);
  animation: turn 8.5s ease-out forwards 1s;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>