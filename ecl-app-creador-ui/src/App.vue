<script setup>
import { RouterView } from 'vue-router';
import Toast from './components/common/Toast.vue';
</script>

<template>
  <Toast />
  <RouterView />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
    integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
</template>

<style scoped></style>
