<template>
  <MenuDeAccesos></MenuDeAccesos>
    <!--v-container>
      <v-card>
        <v-card-title class="text-overline">
          Progress
          <div class="text-info text-h3 font-weight-bold">90%</div>
  
          <div class="text-h6 text-medium-emphasis font-weight-regular">
            $2,938.00 remaining
          </div>
        </v-card-title>
        <br>
        <v-card-text>
          <div
            :style="`right: calc(32 - 32px)`"
            class="position-absolute mt-n8 text-caption text-success"
          >
            Eligibility review
          </div>
          <v-progress-linear
            color="success"
            height="22"
            model-value="90"
            rounded="lg"
          >
            <v-badge
              style="right: 40%"
              class="position-absolute"
              color="white"
              dot
              inline
            ></v-badge>
          </v-progress-linear>
  
          <div class="d-flex justify-space-between py-3">
            <span class="text-success font-weight-medium">
              $26,442.00 remitted
            </span>
  
            <span class="text-medium-emphasis"> $29,380.00 total </span>
          </div>
        </v-card-text>
  
        <v-divider></v-divider>
  
        <v-list-item
          append-icon="mdi-chevron-right"
          lines="two"
          subtitle="Details and agreement"
          link
        ></v-list-item>
      </v-card>
    </v-container-->
  </template>

<script setup>
import MenuDeAccesos from '~/components/MenuDeAccesos'
definePageMeta({
  middleware: ['auth'],  // Aplicamos el middleware de autenticación
});

</script>