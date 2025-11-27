<template>
  <div class="min-h-screen flex flex-col">
    <PublicNavbar />
    <div class="flex flex-1">
      <!-- Left side with chromed background -->
      <div class="hidden w-1/2 bg-gradient-to-r from-yellow-400  to-yellow-600 lg:flex items-center justify-center">
        <div class="text-center">
          <h1 class="text-white text-3xl md:text-4xl font-bold mb-4">Bienvenid@!</h1>
          <p class="text-white text-base md:text-lg">Emergencias Chile.</p>
        </div>
      </div>

      <!-- Right side with registration form -->
      <div class="flex items-center justify-center w-full lg:w-1/2 bg-gray-100 p-8">
        <div class="w-full max-w-md space-y-8">
          <div>
            <h2 class="text-3xl font-extrabold text-center text-gray-900">Registro</h2>
            <p class="mt-2 text-sm text-center text-gray-600">Completa tus datos para registrarte.</p>
          </div>
          <form @submit.prevent="register" class="space-y-6">
            <div>
              <label for="username" class="block text-sm font-medium text-gray-700">Usuario</label>
              <input v-model="username" id="username" name="username" type="text" autocomplete="username" required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700">Correo Electrónico</label>
              <input v-model="email" id="email" name="email" type="email" autocomplete="email" required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700">Contraseña</label>
              <input v-model="password" id="password" name="password" type="password" autocomplete="new-password" required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <button type="submit" class="btn-primary w-full">
              Registrarse
            </button>
          </form>
          <div class="text-sm text-center">
            <router-link to="/login" class="font-medium text-blue-600 hover:text-blue-500">¿Ya tienes una cuenta? Inicia
              sesión</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue';
import { CREATOR_ROLE } from '../constants/config.js';
import logger from '../utils/logger.js';
import PublicNavbar from '../components/navbar/PublicNavbar.vue';
import { showNotification } from '../utils/notification.js';

export default {
  components: {
    PublicNavbar
  },
  setup() {
    const apiService = inject('apiService');
    return { apiService };
  },
  data() {
    return {
      username: '',
      email: '',
      password: ''
    };
  },
  methods: {
    async register() {
      try {
        const response = await this.apiService.post('/api/auth/register', {
          name: this.username,
          email: this.email,
          password: this.password,
          role: CREATOR_ROLE // Aquí defines el rol según tu lógica de negocio
        });

        logger.debug('Respuesta del servidor:', response);
        showNotification('Registro exitoso. Por favor, inicia sesión.', 'success');

        // Puedes redirigir al usuario a otra página usando Vue Router después del registro exitoso
        this.$router.push('/login');

      } catch (error) {
        logger.error('Error al registrar:', error);
        showNotification('Error al intentar registrarse.', 'error');
      }
    }
  }
};
</script>

<style scoped>
.no-scroll {
  overflow: hidden;
}
</style>
