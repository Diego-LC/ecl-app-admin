<template>
  <div class="flex min-h-screen">
    <!-- Left side with chromed background -->
    <div class="hidden w-1/2 bg-gradient-to-r from-purple-300 to-purple-600 lg:flex items-center justify-center">
      <div class="text-center">
        <h1 class="text-white text-3xl md:text-4xl font-bold mb-4">Bienvenid@!</h1>
        <p class="text-white text-base md:text-lg">Emergencias Chile.</p>
      </div>
    </div>

    <!-- Right side with reset form -->
    <div class="flex items-center justify-center w-full lg:w-1/2 bg-gray-200 p-8">
      <div class="w-full max-w-md space-y-8">
        <div>
          <h2 class="text-2xl font-extrabold text-center text-gray-900">Restablecer Contraseña</h2>
          <p class="mt-2 text-sm text-center text-gray-600">Ingrese su nueva contraseña.</p>
        </div>
        <form @submit.prevent="resetPassword" class="space-y-6">
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">Nueva Contraseña</label>
            <input v-model="password" id="password" name="password" type="password" autocomplete="new-password" required
              class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm" />
          </div>
          <div>
            <button type="submit" class="btn-primary w-full bg-purple-500 hover:bg-purple-600 text-white">
              Restablecer Contraseña
            </button>
          </div>
        </form>
        <div class="text-sm text-center">
          <router-link to="/login" class="font-medium text-purple-600 hover:text-purple-500">Volver al inicio de
            sesión</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import logger from '../utils/logger.js';

export default {
  setup() {
    const apiService = inject('apiService');
    const route = useRoute();
    const router = useRouter();
    return { apiService, route, router };
  },
  data() {
    return {
      password: ''
    };
  },
  methods: {
    async resetPassword() {
      try {
        const token = this.route.params.token;
        await this.apiService.post(`/api/auth/reset/${token}`, {
          password: this.password
        });
        alert('Contraseña restablecida correctamente.');
        this.router.push('/login');
      } catch (error) {
        logger.error(error);
        alert('Error al intentar restablecer la contraseña.');
      }
    }
  }
};
</script>

<style scoped>
.no-scroll {
  overflow: hidden;
}

.btn-primary {
  background-color: #6B46C1;
  /* Cambiar al color deseado */
}
</style>
