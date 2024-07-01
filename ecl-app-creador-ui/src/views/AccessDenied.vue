<template>
    <div class="flex min-h-screen items-center justify-center bg-gray-100">
      <div class="p-8 rounded-lg shadow-md text-center bg-white max-w-md">
        <h2 class="text-3xl mb-4 text-red-600">Acceso Denegado</h2>
        <p class="mb-4">No tienes permiso para acceder a esta página.</p>
        <router-link to="/login" class="text-blue-500 hover:underline">Volver al inicio de sesión</router-link>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'AccessDenied'
  }
  </script>
  
  <style scoped>
  </style>
  