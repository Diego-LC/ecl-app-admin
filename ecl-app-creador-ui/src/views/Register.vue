<template>
  <div class="min-h-screen flex flex-col">
    <PublicNavbar />
    <div class="flex flex-1">
      <!-- Left side with chromed background -->
      <div class="hidden w-1/2 bg-gradient-to-r from-yellow-400  to-yellow-600 lg:flex items-center justify-center">
        <div class="text-center">
          <h1 class="text-white text-3xl md:text-4xl font-bold mb-4">Bienvenido al Portal de Creador</h1>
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
            <!-- General Error Alert -->
            <div v-if="errorMessage" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <span class="block sm:inline">{{ errorMessage }}</span>
            </div>

            <div>
              <label for="username" class="block text-sm font-medium text-gray-700">Usuario</label>
              <input v-model="username" id="username" name="username" type="text" autocomplete="username" required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                :class="{ 'border-red-500': fieldErrors.name }" />
              <p v-if="fieldErrors.name" class="mt-1 text-sm text-red-600">{{ fieldErrors.name }}</p>
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700">Correo Electrónico</label>
              <input v-model="email" id="email" name="email" type="email" autocomplete="email" required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                :class="{ 'border-red-500': fieldErrors.email }" />
              <p v-if="fieldErrors.email" class="mt-1 text-sm text-red-600">{{ fieldErrors.email }}</p>
            </div>
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700">Contraseña</label>
              <input v-model="password" id="password" name="password" type="password" autocomplete="new-password" required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                :class="{ 'border-red-500': fieldErrors.password }" />
              <p v-if="fieldErrors.password" class="mt-1 text-sm text-red-600">{{ fieldErrors.password }}</p>
            </div>
            <button type="submit" class="btn-primary w-full">
              Registrarse
            </button>
          </form>
          <div class="text-sm text-center">
            <router-link to="/login" class="font-medium text-blue-600 hover:text-blue-500">¿Ya tienes una cuenta? Inicia sesión</router-link>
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
      password: '',
      errorMessage: '',
      fieldErrors: {}
    };
  },
  methods: {
    async register() {
      this.errorMessage = '';
      this.fieldErrors = {};

      try {
        const response = await this.apiService.post('/api/auth/register', {
          name: this.username,
          email: this.email,
          password: this.password,
          role: CREATOR_ROLE
        });

        logger.debug('Respuesta del servidor:', response);
        showNotification('Registro exitoso. Por favor, inicia sesión.', 'success');
        this.$router.push('/login');
        
      } catch (error) {
        logger.error('Error al registrar:', error);

        
        if (error.response && error.response.data) {
          const data = error.response.data;
          
          // Handle structured validation errors
          if (data.details && Array.isArray(data.details)) {
            this.errorMessage = 'Por favor, corrija los errores en el formulario.';
            data.details.forEach(detail => {
              if (detail.field && detail.message) {
                this.fieldErrors[detail.field] = detail.message;
              }
            });
          } else if (data.message) {
            // Handle generic error message
            if (data.message === 'User already exists') {
              this.errorMessage = 'El correo electrónico ya está registrado.';
            } else {
              this.errorMessage = data.message;
            }
          } else if (data.error) {
            // Handle 'error' property (used by validation middleware)
            this.errorMessage = data.error;
          } else {
            this.errorMessage = 'Ocurrió un error al registrarse. Inténtalo de nuevo.';
          }
        } else if (error.message) {
          // Fallback for network errors or when response is missing
          this.errorMessage = error.message;
        } else {
          this.errorMessage = 'No se pudo conectar con el servidor. Por favor, intente más tarde.';
        }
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
