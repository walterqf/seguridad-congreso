<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card class="pa-0" width="700" elevation="10" rounded="xl" style="overflow: hidden;" >
      <template #loader :loading="!loading">
        <v-progress-linear color="amber-darken-2" indeterminate height="4" :loading="loading" />
      </template>
      <div class="banner-degradado d-flex justify-space-between align-center px-4">
        <div class="text-white font-weight-bold">
            <!-- <v-btn v-if="tienePermiso('CREAR')" :icon="tienePermiso('CREAR').icon" id="btnActualizar" rounded="lg"
        class="me-2" :color="tienePermiso('CREAR').color" v-tooltip:top="'Crear nuevo usuario'"
        @click="handleAddItem"></v-btn> -->


          <div class="text-subtitle-1" >Consulta a RENAP</div>
          <div class="text-subtitle-2">Ingresa un CUI o nombre</div>
        </div>
        <div class="text-grey-darken-3 text-h4 font-weight-bold ">
          RENAP
        </div>
      </div>
      <div class="d-flex justify-center">
        <v-avatar size="80" class="avatar-sobresaliente pa-3" color="white">
          <v-img src="/static/images/renap_fingerPrint.png" cover class="object-center" />
        </v-avatar>
      </div>
      <v-card-text class="">
        <v-tabs v-model="searchTab" grow color="plSecundary">
          <v-tab value="cui" :v-show="tienePermiso('BUSCAR_NOMBRE')"> Buscar por CUI</v-tab>
          <v-tab value="nombre" :v-show="tienePermiso('BUSCAR_NOMBRE')">Buscar por Nombre</v-tab>
        </v-tabs>
        <v-window v-model="searchTab" class="mt-6">
          <v-window-item value="cui">
            <v-form ref="formCUI">
              <v-col cols="12" class="pr-1 mb-2">
                <v-text-field v-model="form.cui" :rules="[rules.cui]" variant="outlined"
                  prepend-inner-icon="mdi-email-outline" type="number">
                  <template v-slot:label>
                    CUI <span style="color: red">*</span>
                  </template></v-text-field>
              </v-col>
            </v-form>
          </v-window-item>
          <v-window-item value="nombre" class="mt-2">
            <v-form ref="formNombres">


              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field v-model="form.primerNombre" :rules="[rules.required]" variant="outlined"
                    label="Primer Nombre" />
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field v-model="form.segundoNombre" variant="outlined" label="Segundo Nombre" />
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field v-model="form.primerApellido" :rules="[rules.required]" variant="outlined"
                    label="Primer Apellido" />
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field v-model="form.segundoApellido" variant="outlined" label="Segundo Apellido" />
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field v-model="form.fechaNacimiento" :rules="[rules.required]" variant="outlined"
                    label="Fecha Nacimiento" type="date" />
                </v-col>
              </v-row>
            </v-form>
          </v-window-item>
        </v-window>

        <v-btn class="mt-4" size="x-large" variant="flat" color="primary" block @click="buscar" :loading="loading"
          :disabled="loading">
          <v-icon icon="mdi-magnify"></v-icon> Buscar
        </v-btn>
        <v-divider class="my-4" />
        <v-card v-if="resultado" class="pa-4 align-center" color="grey-lighten-4" rounded="lg">
          <v-row class="align-center" no-gutters>
            <v-col>
              <v-avatar size="120" class="elevation-3">
                <v-img :src="resultado.foto" cover />
              </v-avatar>

            </v-col>

            <v-col cols="12" md="8">
              <v-card flat class="pa-4" style="max-height: 300px; overflow-y: auto;">
                <h3 class="mb-2">{{ resultado.nombreCompleto }}</h3>
                <v-divider class="mb-2" />
                <div v-for="(valor, etiqueta) in 5" :key="etiqueta" class="mb-1">
                  <p><strong>NOMBRE:</strong> RICHARD PEREZ</p>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </v-card>

      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const rules    = useRules();
const snackBar = useSnackBar();
const { tienePermiso } = usePermisos();
const searchTab = ref('cui')
const form = ref({
  cui: '',
  primerNombre: '',
  segundoNombre: '',
  primerApellido: '',
  segundoApellido: '',
  fechaNacimiento: ''
})

const resultado = ref(null)
const loading = ref(false)

function buscar() {
  try {
     loading.value = true;
     path=searchTab.value=='cui'?'cui':'';

  } catch (error) {
    snackBar.show(error, 'error')
  }finally{
     loading.value=false;
  }

  resultado.value = null

  setTimeout(() => {
    resultado.value = {
      foto: 'https://randomuser.me/api/portraits/men/75.jpg',
      nombreCompleto: 'Juan Carlos Pérez López',
      cui: '1234567890101',
      fechaNacimiento: '1990-05-10',
    }
    loading.value = false
  }, 1500)
}
</script>

<style scoped>
.banner-degradado {
  height: 120px;
  background: linear-gradient(90deg, #d8b138, #ab8719);
  position: relative;
}

.avatar-sobresaliente {
  margin-top: -50px;
  margin-bottom: -20px;
  border: 4px solid white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}
</style>