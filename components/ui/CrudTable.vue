<!-- components/CrudTable.vue -->
<template>
  <div>
    <div class="mb-2" style="text-align: right">
      <v-btn color="primary" @click="openCreate">Crear {{ title }}</v-btn>
    </div>

    <v-data-table
      class="tabla-estilo"
      :headers="headersWithActions"
      :items="items"
      item-value="id"
      item-key="id"
    >
      <template #item.acciones="{ item }">
        <v-btn icon @click="openEdit(item)">
          <v-icon>mdi-pencil</v-icon>
        </v-btn>
        <v-btn icon color="red" @click="deleteItem(item)">
          <v-icon>mdi-delete</v-icon>
        </v-btn>
      </template>
    </v-data-table>

    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>
          {{ editItem ? "Editar" : "Crear" }} {{ title }}
        </v-card-title>
        <v-card-text>
          <v-form>
            <v-text-field
              v-for="field in formFields"
              :key="field.model"
              :label="field.label"
              v-model="formData[field.model]"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="dialog = false">Cancelar</v-btn>
          <v-btn color="primary" @click="save">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  title: String,
  headers: Array,
  items: Array,
  formFields: Array,
});

const emit = defineEmits(["update:items"]);

const dialog = ref(false);
const editItem = ref(null);
const formData = ref({});

const items = ref([...props.items]);

watch(
  () => props.items,
  (val) => {
    items.value = [...val];
  }
);

const headersWithActions = computed(() => [
  ...props.headers,
  { title: "Acciones", key: "acciones", sortable: false },
]);

const openCreate = () => {
  formData.value = {};
  props.formFields.forEach((f) => (formData.value[f.model] = ""));
  editItem.value = null;
  dialog.value = true;
};

const openEdit = (item) => {
  formData.value = { ...item };
  editItem.value = item;
  dialog.value = true;
};

const save = () => {
  if (editItem.value) {
    // Editar
    const index = items.value.findIndex((e) => e.id === editItem.value.id);
    if (index !== -1) items.value[index] = { ...formData.value };
  } else {
    // Crear
    const newId = Math.max(0, ...items.value.map((i) => i.id)) + 1;
    items.value.push({ id: newId, ...formData.value });
  }
  emit("update:items", items.value);
  dialog.value = false;
};

const deleteItem = (item) => {
  items.value = items.value.filter((e) => e.id !== item.id);
  emit("update:items", items.value);
};
</script>
