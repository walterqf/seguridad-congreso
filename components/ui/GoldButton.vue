<template>
    <v-btn class="gold-button" >
      <slot></slot>
    </v-btn>
  </template>
  
  <style scoped>
  .gold-button {
    background: linear-gradient(135deg, #B8860B, #DAA520, #FFD700);
    color: white;
    font-weight: bold;
    text-transform: uppercase;
    border-radius: 8px;
    padding: 10px 20px;
    transition: all 0.3s ease-in-out;
    box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.2);
  }
  
  .gold-button:hover {
    background: linear-gradient(135deg, #9C7600, #ECBB3A, #E2B131);
    transform: scale(1.05);
    box-shadow: 0px 6px 10px rgba(0, 0, 0, 0.3);
  }
  </style>
  