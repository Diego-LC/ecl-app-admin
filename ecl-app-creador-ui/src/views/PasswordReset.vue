<template>
    <div class="flex justify-center items-center h-screen bg-white">
      <div class="p-8 rounded-lg shadow-md text-center w-96">
        <h2 class="text-2xl mb-6">Restablecer Contraseña</h2>
        <form @submit.prevent="resetPassword">
          <div class="mb-6 text-left">
            <label for="password" class="block font-bold mb-1">Nueva Contraseña:</label>
            <input type="password" id="password" v-model="password" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md">
          </div>
          <button type="submit" class="w-full px-3 py-2 bg-yellow-500 text-white rounded-md">Restablecer Contraseña</button>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  import { useRoute, useRouter } from 'vue-router';
  
  export default {
    data() {
      return {
        password: ''
      };
    },
    setup() {
      const route = useRoute();
      const router = useRouter();
      return { route, router };
    },
    methods: {
      async resetPassword() {
        try {
          const token = this.route.params.token;
          const response = await axios.post(`http://localhost:3000/api/auth/reset/${token}`, {
            token: this.token,
            password: this.password
          });
          console.log('Contraseña restablecida:', response.data);
          // Redirigir al usuario a la página de inicio de sesión o mostrar un mensaje de éxito
          this.router.push('/login');
        } catch (error) {
          console.error('Error al restablecer la contraseña:', error.response.data);
          // Manejar el error y mostrar un mensaje al usuario
        }
      }
    }
  }
  </script>
  