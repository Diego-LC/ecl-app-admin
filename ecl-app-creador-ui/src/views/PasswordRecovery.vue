<template>
  <div class="min-h-screen flex flex-col">
    <PublicNavbar />
    <div class="flex flex-1">
      <!-- Left side with chromed background -->
      <div class="hidden w-1/2 bg-gradient-to-r from-green-300 to-green-600 lg:flex items-center justify-center">
        <div class="text-center">
          <h1 class="text-white text-3xl md:text-4xl font-bold mb-4">Bienvenid@!</h1>
          <p class="text-white text-base md:text-lg">Emergencias Chile.</p>
        </div>
      </div>

      <!-- Right side with recovery form -->
      <div class="flex items-center justify-center w-full lg:w-1/2 bg-gray-200 p-8">
        <div class="w-full max-w-md space-y-8">
          <div>
            <h2 class="text-2xl font-extrabold text-center text-gray-900">Recuperar Contraseña</h2>
            <p class="mt-2 text-sm text-center text-gray-600">Ingrese su correo electrónico para recuperar su contraseña.</p>
          </div>
          <form @submit.prevent="recoverPassword" class="space-y-6">
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700">Correo Electrónico</label>
              <input v-model="email" id="email" name="email" type="email" autocomplete="email" required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" />
            </div>
            <div>
              <button type="submit" class="btn-primary w-full bg-green-500 hover:bg-green-600 text-white">
                Recuperar Contraseña
              </button>
            </div>
          </form>
          <div class="text-sm text-center">
            <router-link to="/login" class="font-medium text-green-600 hover:text-green-500">Volver al inicio de sesión</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue';
import { VALID_FRONTEND_PORTS } from '../constants/config.js';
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
      email: ''
    };
  },
  methods: {
    async recoverPassword() {
      try {
        // Obtener el puerto actual del frontend
        const frontendPort = window.location.port;

        // Validar el puerto
        const validPorts = VALID_FRONTEND_PORTS;
        if (!validPorts.includes(frontendPort)) {
          throw new Error('Invalid frontend port');
        }

        // Enviar la solicitud con la cabecera personalizada
        await this.apiService.post('/api/auth/forgot-password', {
          email: this.email
        }, {
          headers: {
            'X-Frontend-Port': frontendPort
          }
        });

        showNotification('Se ha enviado un correo electrónico para restablecer su contraseña.', 'success');
        
      } catch (error) {
        logger.error(error);
        showNotification('Error al intentar recuperar la contraseña.', 'error');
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
  background-color: #18c44c; /* Cambiar al color deseado */
}
</style>
