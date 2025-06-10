<template>
    <v-card class="mx-auto"  border flat>
      <v-list-item class="px-6" height="88">
        <template v-slot:prepend>
          <v-avatar color="surface-light" size="32">🎯</v-avatar>
        </template>
        <v-btn color="success" @click="showAlert" >Success</v-btn>
        <v-btn color="error" @click="showAlertError">Error</v-btn>
        <template v-slot:title> Set an earnings goal. </template>
  
        <template v-slot:append>
          <v-btn
            class="text-none"
            color="primary"
            text="Create goal"
            variant="text"
            slim
          ></v-btn>
        </template>
      </v-list-item>
  
      <v-divider></v-divider>
  
      <v-card-text >


        <v-container>
  <v-row>
    <v-col cols="12">
      <v-text-field label="Nombre" ></v-text-field>
    </v-col>
    <v-col cols="12">
      <v-text-field label="Apellido" ></v-text-field>
    </v-col>
  </v-row>
</v-container>

        <v-form ref="form">
        <v-text-field
          v-model="name"
          :counter="10"
          prepend-inner-icon="mdi-android"
          variant="outlined"
          :rules="nameRules"
          label="Name"
          required
        ></v-text-field>
  
        <v-select
          v-model="select"
          variant="outlined"
          
          :items="items"
          :rules="[v => !!v || 'Item is required']"
          label="Item"
          required
        ></v-select>
  
        <v-checkbox
          v-model="checkbox"
          :rules="[v => !!v || 'You must agree to continue!']"
          label="Do you agree?"
          required
        ></v-checkbox>
  
        <div >
          <v-btn
            class="mt-4"
            color="info"
            
            @click="validate"
          >
            Validate
          </v-btn>
  
          <v-btn
            class="mt-4"
            color="error"
            
            @click="reset"
          >
            Reset Form1
          </v-btn>
  
          <v-btn
            class="mt-4"
            color="warning"
            
            @click="resetValidation"
          >
            Reset Validation
          </v-btn>
        </div>
      </v-form>
        <div class="text-h6 mb-6">Earn my first $100</div>
  
        <div class="text-h4 font-weight-black mb-4">0%</div>
  
        <v-progress-linear
          bg-color="surface-variant"
          class="mb-6"
          color="primary"
          height="10"
          model-value="2"
          rounded="pill"
        ></v-progress-linear>
  
        <div>$0 of $100 earned — 7 days left</div>
      </v-card-text>
    </v-card>
  </template>
  <script setup>
import useAlert from "@/composables/useAlert";
const { showSuccess, showError, showWarning } = useAlert();

  const form = ref(null);
  const name = ref('');
  const nameRules = [
    v => !!v || 'Name is required',
    v => (v && v.length <= 10) || 'Name must be 10 characters or less',
  ];
  const select = ref(null);
  const items = ref(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
  const checkbox = ref(false);
  
  const validate = async () => {
    const { valid } = await form.value.validate();
    if (valid) alert('Form is valid');
  };
  const showAlert = () => {
    showSuccess('text','Titulo','boton conf');
  
};

const showAlertError = () => {
  showWarning('text','Titulo',);
};
  const reset = () => {
    form.value.reset();
  };
  
  const resetValidation = () => {
    form.value.resetValidation();
  };
  </script>
  
