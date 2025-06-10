<template>
  <v-card flat>
    <v-card-title class="d-flex align-center pe-2">
      <v-icon icon="mdi-account-child-circle"></v-icon> &nbsp;
      Crud de usuarios
      <v-btn color="red" @click="handleDelete(2371)">eliminar</v-btn>
      <v-spacer></v-spacer>
      <v-text-field v-model="search" density="compact" label="Buscar" prepend-inner-icon="mdi-magnify"
        variant="solo-filled" flat hide-details single-line class="mr-5"></v-text-field>
      <v-btn icon="mdi-refresh" id="btnEliminar" rounded="lg" class="me-2" variant="tonal" color="primary"
        v-tooltip:top="'Actualizar datos'" @click="handleGetData"></v-btn>
      <v-btn v-if="tienePermiso('CREAR')" :icon="tienePermiso('CREAR').icon" id="btnActualizar" rounded="lg"
        class="me-2" :color="tienePermiso('CREAR').color" v-tooltip:top="'Crear nuevo usuario'"
        @click="handleAddItem"></v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-data-table :headers="headers" :items="items" :loading="loading" :search="search" fixed-header>
      <template v-slot:loading>
        <v-skeleton-loader type="table-row@10"></v-skeleton-loader>
      </template>
      <template v-slot:top>
      </template>
      <template v-slot:item.actions="{ item }">
        <div class="d-flex ga-2 justify-end">
          <v-btn v-if="tienePermiso('ACTUALIZAR')" :icon="tienePermiso('ACTUALIZAR').icon" rounded="lg" class="me-2"
            variant="tonal" color="orange" density="compact" @click="handleEdit(item)"></v-btn>
          <v-btn v-if="tienePermiso('ELIMINAR')" :icon="tienePermiso('ELIMINAR').icon" id="btnEliminar" rounded="lg"
            class="me-2" variant="tonal" color="error" density="compact"></v-btn>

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
      <template v-slot:no-data>
        <div class="text-caption mb-2 text-grey">
          No se encontraron registros.
        </div>
        <v-btn prepend-icon="mdi-backup-restore" rounded="lg" text="Restablecer datos" variant="text" border
          @click="handleGetData"></v-btn>
      </template>
    </v-data-table>
    <v-dialog v-model="dialog" max-width="500">
      <v-card :subtitle="`${isEditing ? 'Actualiza' : 'Crear'} registros de usuario`"
        :title="`${isEditing ? 'Editar' : 'Agregar'} un usuario`">

        <v-card-text>
          <v-form ref="form">
            <v-row no-gutters class="px-1">

              <v-col cols="6" class="pr-1 mb-2">
                <v-text-field v-model="record.id_empleado" variant="outlined" prepend-inner-icon="mdi-email-outline"
                  type="number" :rules="[rules.number]">
                  <template v-slot:label>
                    Id empleado <span style="color: red">*</span>
                  </template></v-text-field>
              </v-col>
              <v-col cols="12" md="6" class="pr-1 mb-2">
                <v-text-field v-model="record.usuario" variant="outlined" :rules="[rules.required]">
                  <template v-slot:label>
                    Usuario <span style="color: red">*</span>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="4" md="6" class="pr-1 mb-2">
                <v-text-field v-model="record.nombre" label="Nombre" variant="outlined" :rules="[rules.required]">
                  <template v-slot:label>
                    Nombre <span style="color: red">*</span>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="4" md="6" class="pr-1 mb-2">
                <v-text-field v-model="record.password" label="Contraseña" type="password" variant="outlined"
                  :rules="[rules.required]">
                  <template v-slot:label>
                    Contraseña <span style="color: red">*</span>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="12" md="12" class="pr-1 mb-2">
                <v-text-field v-model="record.observaciones" label="Observaciones" variant="outlined"
                  :rules="[rules.required]"></v-text-field>
              </v-col>
            </v-row>
            <small class="text-caption text-grey">
              <span style="color: red">*</span>Indica campo obligatorio</small>
            <v-card-actions class="justify-center d-flex">
              <v-btn text="Cancelar" variant="plain" @click="dialog = false"></v-btn>
              <v-btn color="success" append-icon="mdi-content-save-outline"
                style="background-color :#17c653 !important;" text="Guardar" variant="elevated" size="large"
                @click="save"></v-btn>
            </v-card-actions>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-card>
</template>
<script setup>
// ---------------------------  importacion de componenetes ---------------------------

// ---------------------------  definiciones de layouts  ---------------------------
definePageMeta({
  // layout: 'auth',//definiciones de layouts 
  middleware: ['auth'],  // middleware de autenticación

});
// ---------------------------  invocar de composables   ---------------------------
const { tienePermiso } = usePermisos();
const api              = useApi();
const loader           = useLoading();
const { showSuccess,
  confirmarDelete }          = useAlert();
const snackBar         = useSnackBar();
const rules            = useRules();
const { getUsuariosHeaders } 
                       = useHeaders();
const headers          = getUsuariosHeaders();
// ---------------------------  invocar de composables de Tour si es necesario   ---------------------------
// const { startTour } = useTour();
// ---------------------------  invocar de store   ---------------------------
// ---------------------------  definir referencias reactiva   ---------------------------
const items  = ref([]);
const search = ref('')
const form   = ref()
const dialog    = shallowRef(false)
const isEditing = shallowRef(false)
const DEFAULT_RECORD = { id_empleado: '', nombre: '', password: '', observaciones: '', usuario: '' }
const record  = ref(DEFAULT_RECORD)
const permisosAllowed = ['CREAR', 'ACTUALIZAR', 'VER', 'ELIMINAR', 'CREAR_SOL'];
const loading = shallowRef(false)

// ---------------------------  Funciones   ---------------------------
const handleGetData = async () => {
  try {
    loading.value  = true;
    const response = await api.getData('api/Usuario/Get');
    if(response.codigo != 200) throw new Error(response.mensaje);
    items.value = response.data;
  } catch (error) {
    snackBar.show(error, 'error')
  }finally{
    loading.value = false;
  }

};
const handleAddItem = async () => {
  // alert(1)
  isEditing.value = false
  record.value = DEFAULT_RECORD
  dialog.value = true

};
const handleEdit = async (item) => {
  isEditing.value = true;
  dialog.value = true
  record.value = {
    id_empleado: item.id_empleado,
    id_usuario: item.id_usuario,
    nombre: item.nombre,
    password: item.password,
    observaciones: item.observaciones,
    usuario: item.usuario_ing
  }
}
const save = async () => {
  try {
    const { valid } = await form.value.validate()
    if (!valid) throw new Error('validar campos del formulario');
    let acction = "Save";
    if (isEditing.value) acction = "Update"
    const response = await api.postData(`api/Usuario/${acction}`, record.value);
    if (response.codigo != 200) throw new Error(response.mensaje);
    dialog.value = false
    showSuccess(response.mensaje, 'ok')
    handleGetData();
  } catch (error) {
    snackBar.show(error, 'error')
  } finally {
    loader.hide();
  }
}
const handleDelete = async (id) => {
  const confirmado = await confirmarDelete({
    title: '¿Eliminar registro?',
    text: 'Esta acción eliminará el usuario de forma permanente.',
  })
  if (confirmado) {
    // Aquí va la lógica de eliminación
    console.log('✅ Registro eliminado')
    // Opcional: mostrar notificación de éxito
  }
  // await api.deleteData(`/items/${id}`);
  // handleGetData();
};
// ---------------------------  definir ciclo de vida de vue   ---------------------------
onMounted(handleGetData);
</script>