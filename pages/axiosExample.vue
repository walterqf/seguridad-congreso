<template>
  <v-container>

    
    <v-card class="pa-5 rounded-lg">
      <v-row>
        <v-col cols="12" md="2" class="text-center text-md-left">
          <v-badge bordered color="success">
            <v-avatar size="110" rounded="0" id="FotoUsuario">
              <v-img src="https://randomuser.me/api/portraits/men/85.jpg" alt="Profile Picture" class="rounded-lg" />
            </v-avatar>
          </v-badge>
        </v-col>
        <v-col cols="12" md="7" id="stepUsuario">
          <div class="d-flex align-center justify-center justify-md-start">
            <span class="text-h6 font-weight-bold hover-text " >{{ auth.getNickname }}</span>
            <v-icon class="ml-1 hover-text" color="primary"> mdi-octagram </v-icon>
          </div>
          <div class="hover-text text-caption text-grey text-center text-md-left ">
            <v-icon class="ml-1 hover-text text-grey" color="primary">mdi-code-block-tags</v-icon> Programador
            <v-icon class="ml-1 hover-text text-grey" color="primary">mdi-map-marker</v-icon> Mixco,Guatemala
            <v-icon class="ml-1 hover-text text-grey" color="primary">mdi-email</v-icon> rvperez@congreso.gob.gt
          </div>
          <p class="mt-2 text-body-2 text-center text-md-left hover-text">
           Información personal<br />
           Ficha de empleado
          </p>
        </v-col>
        <v-col cols="12" md="3" class="text-center text-md-right">
          <v-btn size="small" variant="tonal" color="purple-lighten-2" elevation="0" v-tooltip:top="'Actualizar'">Actualizar</v-btn>
          <v-btn size="small" class="ml-2" color="purple" elevation="0" v-tooltip:top="'ver'">ver</v-btn>

          <v-btn size="small" class="ml-2" color="green" elevation="0" v-tooltip:top="'Tour de funcionalidad basica'"  variant="tonal" @click="startTour('exampleAxios')">   <v-icon  icon=" mdi-shoe-print" ></v-icon>
          </v-btn>
      

          <v-sheet class="d-flex align-center px-2 py-1 mx-auto my-2"  rounded="lg"
            id="progressOpt">
            <div class="mr-4 text-blue text-caption">Progreso</div>
            <v-progress-linear :location="null" buffer-value="6" color="green" max="9" min="0" model-value="5"
              rounded></v-progress-linear>

            <div class="ms-4 text-grey text-caption">4/9</div>
          </v-sheet>
        </v-col>
      </v-row>
      <v-divider class="my-3" />
      <!-- <v-row>
        <v-col cols="2" class="text-center hover-text">
          <v-container>
            <v-row class="d-flex flex-wrap">
              <v-col class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3">
                <div class="d-flex align-items-center">
                  <v-icon class="mr-1 hover-text" color="success">mdi-arrow-up-thin</v-icon>
                  <div class="fs-2 fw-bold">
                    4,500$
                  </div>
                </div>
                <div class="grey--text">Earnings</div>
              </v-col>
            </v-row>
          </v-container>
        </v-col>
        <v-col cols="2" class="text-center hover-text">
          <v-container>
            <v-row class="d-flex flex-wrap">
              <v-col class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3">

                <div class="d-flex align-items-center">
                  <v-icon class="mr-1 hover-text" color="error">mdi-arrow-down-thin</v-icon>
                  <div class="fs-2 fw-bold">
                    4,500$
                  </div>
                </div>
                <div class="grey--text">Earnings</div>
        
              </v-col>
            </v-row>
          </v-container>
        </v-col>
        <v-col cols="2" class="text-center hover-text">
          <v-container>
            <v-row class="d-flex flex-wrap">

              <v-col class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3">

                <div class="d-flex align-items-center">
                  <v-icon class="mr-1 hover-text" color="orange">mdi-arrow-left-right</v-icon>
                  <div class="fs-2 fw-bold">
                    4,500$
                  </div>
                </div>
                <div class="grey--text">Earnings</div>
 
              </v-col>
            </v-row>
          </v-container>
        </v-col>
      </v-row> -->
      <v-divider class="my-1" />
      <v-tabs v-model="tab" :items="tabs" align-tabs="left" color="blue" class="text-grey" height="60"
        id="seccionesDisponibles">
        <template v-slot:tab="{ item }">
          <v-tab :prepend-icon="item.icon" :text="item.text" :value="item.value" class="text-none hover-text"></v-tab>
        </template>
        <template v-slot:item="{ item }">
          <v-tabs-window-item :value="item.value" class="pa-4 hover-text text-grey">
            <v-container v-if="item.value != 'tab-5'">
              <h3 class="text-purple"> Permisos</h3>
              <h6>Con ciclo</h6>
              <v-row align="center" justify="center">
                <template v-for="permiso in permisosAllowed" :key="permiso">
                  <v-col v-if="tienePermiso(permiso)" class="text-center" cols="2">
                    <v-btn variant="tonal" :color="tienePermiso(permiso).color"
                      @click="mostrarMensaje(tienePermiso(permiso).title, tienePermiso(permiso).color)">
                      <v-icon>{{ tienePermiso(permiso).icon }}</v-icon>
                      {{ tienePermiso(permiso).title }}
                    </v-btn>
                  </v-col>
                </template>
              </v-row>
              <v-list :items="items" item-title="summary" item-value="temperatureF"></v-list>
            </v-container>

            <v-container v-else>
              <v-sheet border rounded>
                <v-data-table   :headers="headers" :items="items" :loading="loading">
                  
                  <template v-slot:loading>
                    <v-skeleton-loader type="table-row@10"></v-skeleton-loader>
                  </template>
                  <template v-slot:top>
                    <v-toolbar dark>
                      <v-toolbar-title>
                        <v-icon color="medium-emphasis" icon="mdi-account-group" size="x-small" start></v-icon>
                        
                      </v-toolbar-title>

                      <v-btn icon="mdi-refresh" id="btnRefresh" rounded="lg" class="me-2" variant="tonal"
                        color="secondary" size="small" @click="refresh"></v-btn>
                      <v-btn icon="mdi-plus" id="btnAdd" rounded="lg" class="me-2" variant="tonal" color="blue"
                        size="small"></v-btn>

                    </v-toolbar>
                  </template>
                  <template v-slot:item.actions="{ item }">
                    <div class="d-flex ga-2 justify-end">
                      <v-btn  v-if="tienePermiso('ACTUALIZAR')"  :icon="tienePermiso('ACTUALIZAR').icon" id="btnActualizar" rounded="lg" class="me-2" variant="tonal"
                        color="orange" density="compact"></v-btn>
                        <v-btn v-if="tienePermiso('ELIMINAR')" :icon="tienePermiso('ELIMINAR').icon" id="btnEliminar" rounded="lg" class="me-2" variant="tonal"
                        color="error" density="compact"></v-btn>
                      
                    </div>
                  </template>

                  <template v-slot:item.horsepower="{ value }">
                    <div class="text-medium-emphasis">
                      <span>{{ value }}</span>

                      <v-icon icon="mdi-horse-variant-fast" end></v-icon>
                    </div>
                  </template>

                  <template v-slot:item.torque="{ value }">
                    <div class="text-medium-emphasis">
                      <span>{{ value }}</span>
                      <v-icon icon="mdi-tire" end></v-icon>
                    </div>
                  </template>
                </v-data-table>
              </v-sheet>
            </v-container>
          </v-tabs-window-item>
        </template>
      </v-tabs>

    </v-card>
  </v-container>
</template>

<script setup>

// ---------------------------  importacion de componenetes ---------------------------
import { useSnackbarStore } from "@/store/snackbar";
import { useAuthStore } from '~/store/auth';  
// import introJs from 'intro.js'
// import 'intro.js/minified/introjs.min.css'
// ---------------------------  definiciones de layouts  ---------------------------
definePageMeta({
  // layout: 'auth',//definiciones de layouts 
  // middleware: ['auth'],  // middleware de autenticación

});
// ---------------------------  invocar de composables   ---------------------------
const { tienePermiso } = usePermisos();
const auth = useAuthStore();
// const {useLoadingStore} =useLoading();
const api = useApi();
// ---------------------------  invocar de composables de Tour si es necesario   ---------------------------
const { startTour } = useTour();
// ---------------------------  invocar de store   ---------------------------

const snackbar = useSnackbarStore();

// ---------------------------  definir referencias reactiva   ---------------------------
const items = ref([]);
const data=ref(1);
const este=data.value;
const permisosAllowed = ['CREAR', 'ACTUALIZAR', 'VER', 'ELIMINAR', 'CREAR_SOL'];
const tab = shallowRef('tab-5')
const tabs = [
  {
    icon: 'mdi-book-open-page-variant',
    text: 'Datos personales',
    value: 'tab-1',
  },
  {
    icon: 'mdi-handshake-outline',
    text: 'Documentos',
    value: 'tab-2',
  },
  {
    icon: 'mdi-license',
    text: 'Datos familiares',
    value: 'tab-3',
  },
  {
    icon: 'mdi-shield-lock-outline',
    text: 'Contratos',
    value: 'tab-4',
  },
  {
    icon: 'mdi-cable-data',
    text: 'Listado',
    value: 'tab-5',
  },

]
const loading = shallowRef(false)
const headers = [
{ title: 'id_usuario', key: 'id_usuario', align: 'start' },
    { title: 'nombre', key: 'nombre', align: 'start' },
    { title: 'observaciones', key: 'observaciones' },
    { title: 'activo', key: 'activo' },
    { title: 'usuario', key: 'usuario', align: 'end' },
    { title: 'Actions', key: 'actions', align: 'end', sortable: false },
  ]

// ---------------------------  Funciones   ---------------------------
const refresh = () => {
  loading.value = true
  fetchItems();
  setTimeout(() => {
    loading.value = false
  }, 2000)
};
const mostrarMensaje = (mensaje, type) => {
  snackbar.showSnackbar(mensaje, type);
};
const fetchItems = async () => {
  // items.value = await api.getData('api/Usuario');
  // const response=await api.getData('api/Usuario');
  // items.value = response.data;
  // console.log(items.value, 'INGRESO')
};
const addItem = async () => {
  await api.postData('/items', { nombre: 'Nuevo Item' });
  fetchItems();
};
const updateItem = async (id) => {
  await api.updateData(`/items/${id}`, { nombre: 'Item actualizado' });
  fetchItems();
};

const removeItem = async (id) => {
  await api.deleteData(`/items/${id}`);
  fetchItems();
};

// ---------------------------  definir ciclo de vida de vue   ---------------------------
onMounted(fetchItems);
</script>
