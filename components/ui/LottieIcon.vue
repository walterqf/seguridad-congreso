<!-- components/LottieIcon.vue -->
<template>
    <div :id="containerId" :style="{ width, height }" />
  </template>
  
  <script setup>
  import { onMounted } from 'vue'
  import lottie from 'lottie-web'
  
  const props = defineProps({
    name: String,
    width: { type: String, default: '100px' },
    height: { type: String, default: '100px' }
  })
  
  const containerId = `lottie-${Math.random().toString(36).substring(2)}`
  
  onMounted(() => {
    lottie.loadAnimation({
      container: document.getElementById(containerId),
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: `/unicornicons/${props.name}.json`
    })
  })
  </script>
  