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

      <!-- Right side with login form -->
      <div class="flex items-center justify-center w-full lg:w-1/2 bg-gray-100 p-8">
        <div class="w-full max-w-md space-y-8">
          <div>
            <h2 class="text-2xl font-extrabold text-center text-gray-900">Iniciar Sesión</h2>
            <p class="mt-2 text-sm text-center text-gray-600">Bienvenido de nuevo, por favor ingresa tus credenciales.</p>
          </div>
          <form @submit.prevent="login" class="space-y-6">
            <!-- Error Alert -->
            <div v-if="errorMessage" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <span class="block sm:inline">{{ errorMessage }}</span>
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-gray-700">Correo Electrónico</label>
              <input v-model="email" id="email" name="email" type="email" autocomplete="email" required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700">Contraseña</label>
              <input v-model="password" id="password" name="password" type="password" autocomplete="current-password"
                required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
              <button type="submit" class="btn-primary w-full">
                Iniciar Sesión
              </button>
            </div>
          </form>
          <div class="text-sm text-center">
            <router-link to="/password-recovery" class="font-medium text-indigo-600 hover:text-indigo-500">¿Olvidaste tu
              contraseña?</router-link>
          </div>
          <div class="text-sm text-center">
            <router-link to="/register" class="font-medium text-indigo-600 hover:text-indigo-500">¿No tienes una cuenta?
              Regístrate</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue';
import logger from '../utils/logger.js';
import PublicNavbar from '../components/navbar/PublicNavbar.vue';
import { showNotification } from '../utils/notification.js';

export default {
  components: {
    PublicNavbar
  },
  setup() {
    const apiService = inject('apiService');
    const authService = inject('authService');
    return { apiService, authService };
  },
  data() {
    return {
      email: '',
      password: '',
      errorMessage: ''
    };
  },
  methods: {
    async login() {
      this.errorMessage = ''; // Clear previous errors
      try {
        const response = await this.apiService.post('/api/auth/login', {
          email: this.email,
          password: this.password
        });
        if (response.data && response.data.token) {
          this.authService.saveUser(response.data);
          this.$router.push('/home');
        } else {
           this.errorMessage = 'Respuesta inválida del servidor.';
        }
      } catch (error) {
        logger.error(error);
        if (error.response) {
            const message = error.response.data?.message || '';
            if (message === 'Invalid credentials') {
                this.errorMessage = 'Correo electrónico o contraseña incorrectos.';
            } else if (message === 'User not found') {
                this.errorMessage = 'El usuario no existe.';
            } else {
                this.errorMessage = 'Ocurrió un error al iniciar sesión. Inténtalo de nuevo.';
            }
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
