<template>
  <div class="min-h-screen flex flex-col">
    <PublicNavbar />
    <div class="flex flex-1">
      <!-- Left side with chromed background -->
      <div
        class="hidden w-1/2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 lg:flex items-center justify-center"
      >
        <div class="text-center">
          <h1 class="text-white text-3xl md:text-4xl font-bold mb-4">Bienvenido al Portal de Creador</h1>
          <p class="text-white text-base md:text-lg">Emergencias Chile.</p>
        </div>
      </div>

      <!-- Right side with reset form -->
      <div class="flex items-center justify-center w-full lg:w-1/2 bg-gray-100 p-8">
        <div class="w-full max-w-md space-y-8">
          <div>
            <h2 class="text-2xl font-extrabold text-center text-gray-900">Restablecer Contraseña</h2>
            <p class="mt-2 text-sm text-center text-gray-600">Ingrese su nueva contraseña.</p>
          </div>
          <form @submit.prevent="resetPassword" class="space-y-6">
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700">Nueva Contraseña</label>
              <input
                v-model="password"
                id="password"
                name="password"
                type="password"
                autocomplete="new-password"
                required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div class="h-10 flex items-center justify-center">
              <p v-if="errorMessage" class="text-sm text-center text-red-600">{{ errorMessage }}</p>
            </div>
            <div>
              <button
                type="submit"
                class="btn-primary w-full flex items-center justify-center gap-2"
                :disabled="isSubmitting"
              >
                <span v-if="isSubmitting" class="loader" aria-hidden="true"></span>
                <span>{{ isSubmitting ? 'Actualizando...' : 'Restablecer Contraseña' }}</span>
              </button>
            </div>
          </form>
          <div class="text-sm text-center">
            <router-link to="/login" class="font-medium text-indigo-600 hover:text-indigo-500">Volver al inicio de
              sesión</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import logger from '../utils/logger.js';
import PublicNavbar from '../components/navbar/PublicNavbar.vue';
import { showNotification } from '../utils/notification.js';

export default {
  components: {
    PublicNavbar
  },
  setup() {
    const apiService = inject('apiService');
    const route = useRoute();
    const router = useRouter();
    return { apiService, route, router };
  },
  data() {
    return {
      password: '',
      errorMessage: '',
      isSubmitting: false
    };
  },
  methods: {
    async resetPassword() {
      try {
        this.errorMessage = '';
        this.isSubmitting = true;
        logger.debug('Password reset submit', { route: this.$route.path });
        const token = this.route.params.token;
        const response = await this.apiService.post(`/api/auth/reset/${token}`, {
          password: this.password
        });

        if (response.status === 200 || response.status === 201 || response.status === 204) {
          logger.debug('Respuesta del servidor:', response.data);
        }
        showNotification('Contraseña restablecida correctamente.', 'success');
        this.router.push('/login');
      } catch (error) {
        const status = error.response?.status;
        const data = error.response?.data || {};
        const backendMessage = data.message || data.error;
        const detailMessage = Array.isArray(data.details) ? data.details[0]?.message : undefined;

        if (backendMessage || detailMessage) {
          logger.warn('Reset password - error de validación', { message: backendMessage, detail: detailMessage, status });
          this.errorMessage = detailMessage || backendMessage;
        } else {
          logger.error(error);
          this.errorMessage = 'Error al intentar restablecer la contraseña.';
        }
      } finally {
        this.isSubmitting = false;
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
  background-color: #4f46e5; /* Indigo consistente con login */
}

.btn-primary[disabled] {
  opacity: 0.7;
  cursor: not-allowed;
}

.loader {
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top: 2px solid white;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
