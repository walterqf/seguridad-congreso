<template>
  <div class="background-image">
    <!-- <v-img
        class="mx-auto my-6"
        max-width="228"
        src="https://cdn.vuetifyjs.com/docs/images/logos/vuetify-logo-v3-slim-text-light.svg"
      ></v-img> -->

    <v-card class="mx-auto pa-12 pb-8" elevation="8" max-width="448" rounded="lg">


      <!-- <img width="100%" src="/static/images/Logo Congreso - X LEGISLATURA 2024_horizontal color.png" /> -->
      <!-- <v-badge  color="error" content="ATLAS"> 
        </v-badge> -->

      <v-card-title class="text-center text-h3 text-md-h3 text-lg-h3 font-weight-bold text-plSecundary">SEGURIDAD</v-card-title>
      <v-card-subtitle class="text-plPrimary">Congreso de la republica de Guatemala</v-card-subtitle>

      <form @submit.prevent="handleLogin">

        <!-- <div class="text-h6 mb-6">Earn my first $100</div> -->
        <div dark>Usuario</div>
        <v-text-field v-model="usuario" density="compact" placeholder="Id ó CUI"
          prepend-inner-icon="mdi-account-card-outline" variant="outlined" color="plSecundary"></v-text-field>

        <div class="d-flex justify-space-between">
          Contraseña

          <a class="text-caption text-decoration-none text-blue" href="#" rel="noopener noreferrer" target="_blank">
            ¿Olvidaste tu contraseña?
          </a>
        </div>
        <v-text-field v-model="password" :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible ? 'text' : 'password'" density="compact" placeholder="Enter your password"
          prepend-inner-icon="mdi-lock-outline" variant="outlined" color="plSecundary"
          @click:append-inner="visible = !visible"></v-text-field>

        <GoldButton class="mb-8" size="large"  type="submit" block  :loading="loading">
          Ingresar</GoldButton>
      </form>
      <!-- <v-btn
          class="mb-8"
          color="plSecundary"
          size="large"
          block
        >
          Ingresar
        </v-btn> -->
      <v-card-text class="text-center">
        <!-- <a class="text-blue text-decoration-none" href="#" rel="noopener noreferrer" target="_blank">
          Sign up now <v-icon icon="mdi-chevron-right"></v-icon>
        </a> -->
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>

definePageMeta({ layout: 'auth' });

import { useAuthStore } from '~/store/auth';
const GoldButton = defineAsyncComponent(() => import("@/components/ui/GoldButton.vue"));

// const loading       = useLoading();
const loading = ref(false);
const { showError } = useAlert();
const authLogin = useAuthStore();
const router = useRouter();

const usuario = ref('1234567890101');
const password = ref('1234');
const visible = ref(false);



const handleLogin = async () => {
  try {
    loading.value = true;
    const response = await authLogin.loginUser(usuario.value, password.value);
    if (response.codigo != 200) throw response.mensaje;
    console.log('response', response)
    router.push('/');  // Redirigimos al dashboard después de un login exitoso
  } catch (error) {
    showError(error);
    console.log(error)
  } finally {
    loading.value = false;
    // loading.hide();
  }
}
</script>
<style scoped>
/* Restablecer márgenes y asegurarse de que el fondo ocupe toda la pantalla */
html,
body,
.background-image {
  margin: 0;
  padding: 0;
  height: 100%;
}

.background-image {
  position: relative;
  /* Necesario para crear la capa de fondo con degradado */
  background: url('/static/fondos/Hemiciclo.jpg') no-repeat center center fixed;
  background-size: cover;
  height: 100vh;
  /* Ocupa toda la altura de la ventana */
  display: flex;
  justify-content: center;
  align-items: center;
}

.background-image::before {
  content: '';
  /* Crear un pseudo-elemento para el degradado */
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  /* background: rgb(10, 34, 49); */
  /* background: linear-gradient(90deg, rgba(10,34,49,0.896796218487395) 0%, rgba(20,71,103,0.8267682072829132) 53%, rgba(18,69,101,0.9416141456582633) 100%); */
  /* background: linear-gradient(90deg, rgba(190, 190, 190, 0.57) 0%, rgba(212, 212, 212, 0.527) 53%, rgba(219, 219, 219, 0.542) 100%); */
  background: rgb(1, 44, 82);
  background: linear-gradient(0deg, rgb(0, 40, 75) 0%, rgba(0, 26, 48, 0.911) 36%, rgba(1, 25, 46, 0.718) 100%);
  z-index: 1;
  /* Asegurar que el degradado esté sobre la imagen */
}

.v-card {
  background-color: rgb(255, 255, 255);
  /* Fondo semitransparente para el card */
  padding: 20px;
  width: 100%;
  max-width: 448px;
  /* Definir el ancho máximo del formulario */
  box-sizing: border-box;
  position: relative;
  z-index: 2;
  /* Asegurar que el card esté encima del degradado */
}

/* Estilos adicionales para mejorar la visibilidad */
.v-img {
  max-width: 228px;
  margin: auto;
}
</style>