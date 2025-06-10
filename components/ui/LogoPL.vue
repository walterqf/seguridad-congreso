<template>
  <img class="plLogo" alt="PL Logo" src="/static/images/logoPL2.png" />
</template>
<style>
.plLogo {
  height: 90px;
  width: 90px;
  animation: pulsate 2s ease-in-out;
}

@keyframes pulsate {
  0% {
    transform: scale(1);
    opacity: 1;
  }

  50% {
    transform: scale(1.1);
    opacity: 0.7;
  }

  100% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>