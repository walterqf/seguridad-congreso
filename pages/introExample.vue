<template>
    <div class="pa-4">
      <v-btn id="btnTour" @click="startTour" color="primary" class="mb-4">
        Iniciar Tour
      </v-btn>
  
      <v-btn id="btnEjemplo" color="success" class="ma-2">
        Botón de Ejemplo
      </v-btn>
  
      <div id="tabla" class="ma-4">
        <v-data-table :headers="headers" :items="items" class="elevation-1"></v-data-table>
      </div>
    </div>
  </template>
  
  <script setup>
  import introJs from 'intro.js'
  import 'intro.js/minified/introjs.min.css'
  
  const headers = [
    { text: 'Nombre', value: 'name' },
    { text: 'Edad', value: 'age' }
  ]
  
  const items = [
    { name: 'Juan', age: 25 },
    { name: 'Ana', age: 30 }
  ]
  
  const startTour = () => {
    const intro = introJs()
    intro.setOptions({
      steps: [
        {
          intro: "👋 ¡Bienvenido! Este es el primer paso del tour."
        },
        {
          element: '#btnEjemplo',
          intro: "Este es un botón que hace algo importante."
        },
        {
          element: '#tabla',
          intro: "Aquí puedes ver los datos disponibles."
        }
      ],
      showStepNumbers: true,
      showBullets: true,
      exitOnOverlayClick: true,
      nextLabel: 'Siguiente',
      prevLabel: 'Anterior',
      doneLabel: 'Listo'
    })
    intro.start()
  }
  </script>
  