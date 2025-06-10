<template>
  <v-container>
    <v-row>
      <!-- Columna izquierda: Listado de tablas -->
      <v-col cols="12" md="3">
        <v-list nav dense>
          <v-list-item
            v-for="item in listaTablas"
            :key="item.nombre"
            @click="tablaSeleccionada = item.nombre"
            :active="tablaSeleccionada === item.nombre"
          >
            <v-list-item-title style="font-weight: bold; font-size: 1rem; color: #333">{{
              item.nombre
            }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-col>

      <!-- Columna derecha: Contenido de la tabla seleccionada -->
      <v-col cols="12" md="9">
        <div v-if="!permisos">
          <p>No tienes permisos para ver esta información.</p>
        </div>

        <div v-if="permisos && tablaSeleccionadaComponente">
          <component :is="tablaSeleccionadaComponente" />
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
:deep(.tabla-estilo thead th) {
  font-weight: bold;
  font-size: 1.05rem;
  background-color: #f5f5f5;
  color: #333;
  text-align: center;
}
</style>

<script setup>
import { ref, computed, defineComponent, h } from "vue";
import { VDataTable } from "vuetify/components";
import CrudTable from "~/components/ui/CrudTable.vue";

// Props
defineProps(["permisos"]);

// Estado
const tablaSeleccionada = ref("Bitácora");

const listaTablas = [
  { nombre: "Bitácora" },
  { nombre: "Bitácora Alta Baja" },
  { nombre: "Documento Alta Baja" },
  { nombre: "Estado" },
  { nombre: "Menú" },
  { nombre: "Menú Acción" },
  { nombre: "Menú Acción Usuario" },
  { nombre: "Sistema" },
  { nombre: "Usuario" },
  { nombre: "Usuario Rol" },
];

// Datos y headers de ejemplo
const bitacora = ref([
  { id: 1, accion: "Inicio de sesión", fecha: "2025-05-28" },
  { id: 2, accion: "Cierre de sesión", fecha: "2025-05-28" },
]);
const bitacoraHeaders = [
  { title: "ID", key: "id" },
  { title: "Acción", key: "accion" },
  { title: "Fecha", key: "fecha" },
];

const bitacoraAB = ref([{ id: 1, tipo: "Alta", motivo: "Nuevo ingreso" }]);
const bitacoraABHeaders = [
  { title: "ID", key: "id" },
  { title: "Tipo", key: "tipo" },
  { title: "Motivo", key: "motivo" },
];

const documentoAB = ref([{ id: 1, documento: "DUI", estado: "Activo" }]);
const documentoABHeaders = [
  { title: "ID", key: "id" },
  { title: "Documento", key: "documento" },
  { title: "Estado", key: "estado" },
];

const estado = ref([
  { id: 1, nombre: "Activo" },
  { id: 2, nombre: "Inactivo" },
]);
const estadoHeaders = [
  { title: "ID", key: "id" },
  { title: "Nombre", key: "nombre" },
];

const menu = ref([{ id: 1, nombre: "Inicio" }]);
const menuHeaders = [
  { title: "ID", key: "id" },
  { title: "Nombre", key: "nombre" },
];

const menuAccion = ref([{ id: 1, nombre: "Crear", menu_id: 1 }]);
const menuAccionHeaders = [
  { title: "ID", key: "id" },
  { title: "Nombre", key: "nombre" },
  { title: "Menú ID", key: "menu_id" },
];

const menuAccionUsuario = ref([{ id: 1, usuario: "admin", accion: "Crear" }]);
const menuAccionUsuarioHeaders = [
  { title: "ID", key: "id" },
  { title: "Usuario", key: "usuario" },
  { title: "Acción", key: "accion" },
];

const sistema = ref([{ id: 1, nombre: "Gestión de Usuarios" }]);
const sistemaHeaders = [
  { title: "ID", key: "id" },
  { title: "Nombre", key: "nombre" },
];

const usuarios = ref([{ id: 1, nombre: "Juan", rol: "Admin" }]);
const usuarioHeaders = [
  { title: "ID", key: "id" },
  { title: "Nombre", key: "nombre" },
  { title: "Rol", key: "rol" },
];

const usuarioRol = ref([{ id: 1, usuario: "Juan", rol: "Admin" }]);
const usuarioRolHeaders = [
  { title: "ID", key: "id" },
  { title: "Usuario", key: "usuario" },
  { title: "Rol", key: "rol" },
];

// Map de componentes dinámicos
const tablaSeleccionadaComponente = computed(() => {
  const map = {
    Bitácora: defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: bitacoraHeaders,
            items: bitacora.value,
            formFields: [
              { label: "Acción", model: "accion" },
              { label: "Fecha", model: "fecha" },
            ],
          });
      },
    }),
    "Bitácora Alta Baja": defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: bitacoraABHeaders,
            items: bitacoraAB.value,
            formFields: [
              { label: "Tipo", model: "tipo" },
              { label: "Motivo", model: "motivo" },
            ],
          });
      },
    }),
    "Documento Alta Baja": defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: documentoABHeaders,
            items: documentoAB.value,
            formFields: [
              { label: "Documento", model: "documento" },
              { label: "Estado", model: "estado" },
            ],
          });
      },
    }),
    Estado: defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: estadoHeaders,
            items: estado.value,
            formFields: [{ label: "Nombre", model: "nombre" }],
          });
      },
    }),
    Menú: defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: menuHeaders,
            items: menu.value,
            formFields: [{ label: "Nombre", model: "nombre" }],
          });
      },
    }),
    "Menú Acción": defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: menuAccionHeaders,
            items: menuAccion.value,
            formFields: [
              { label: "Nombre", model: "nombre" },
              { label: "Menú ID", model: "menu_id" },
            ],
          });
      },
    }),
    "Menú Acción Usuario": defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: menuAccionUsuarioHeaders,
            items: menuAccionUsuario.value,
            formFields: [
              { label: "Usuario", model: "usuario" },
              { label: "Acción", model: "accion" },
            ],
          });
      },
    }),
    Sistema: defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: sistemaHeaders,
            items: sistema.value,
            formFields: [{ label: "Nombre", model: "nombre" }],
          });
      },
    }),
    Usuario: defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: usuarioHeaders,
            items: usuarios.value,
            formFields: [
              { label: "Nombre", model: "nombre" },
              { label: "Rol", model: "rol" },
            ],
          });
      },
    }),
    "Usuario Rol": defineComponent({
      setup() {
        return () =>
          h(CrudTable, {
            class: "tabla-estilo", // <- clase personalizada
            headers: usuarioRolHeaders,
            items: usuarioRol.value,
            formFields: [
              { label: "Usuario", model: "usuario" },
              { label: "Rol", model: "rol" },
            ],
          });
      },
    }),
  };

  return map[tablaSeleccionada.value] ?? null;
});
</script>
