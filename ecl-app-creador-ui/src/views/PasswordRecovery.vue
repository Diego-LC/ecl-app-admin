<template>
  <div class="min-h-screen flex flex-col">
    <PublicNavbar />
    <div class="flex flex-1">
      <!-- Left side with chromed background, matching login/register palette -->
      <div
        class="hidden w-1/2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 lg:flex items-center justify-center"
      >
        <div class="text-center">
          <h1 class="text-white text-3xl md:text-4xl font-bold mb-4">
            Bienvenido al Portal de Creador
          </h1>
          <p class="text-white text-base md:text-lg">Emergencias Chile.</p>
        </div>
      </div>

      <!-- Right side with recovery form -->
      <div
        class="flex items-center justify-center w-full lg:w-1/2 bg-gray-100 p-8"
      >
        <div class="w-full max-w-md space-y-8">
          <div>
            <h2 class="text-2xl font-extrabold text-center text-gray-900">
              Recuperar Contraseña
            </h2>
            <p class="mt-2 text-sm text-center text-gray-600">
              Ingrese su correo electrónico para recuperar su contraseña.
            </p>
          </div>
          <form @submit.prevent="recoverPassword" class="space-y-6">
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700"
                >Correo Electrónico</label
              >
              <input
                v-model="email"
                id="email"
                name="email"
                type="email"
                autocomplete="email"
                required
                class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div class="h-10 flex items-center justify-center">
              <p v-if="errorMessage" class="text-sm text-center text-red-600">{{ errorMessage }}</p>
              <p v-else-if="successMessage" class="text-sm text-center text-green-600">{{ successMessage }}</p>
            </div>
            <div>
              <button
                type="submit"
                class="btn-primary w-full flex items-center justify-center gap-2"
                :disabled="isSubmitting"
              >
                <span v-if="isSubmitting" class="loader" aria-hidden="true"></span>
                <span>{{ isSubmitting ? 'Enviando...' : 'Recuperar Contraseña' }}</span>
              </button>
            </div>
          </form>
          <div class="text-sm text-center">
            <router-link
              to="/login"
              class="font-medium text-indigo-600 hover:text-indigo-500"
              >Volver al inicio de sesión</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { VALID_FRONTEND_PORTS, API_BASE_URL } from '../constants/config.js';
import logger from '../utils/logger.js';
import PublicNavbar from '../components/navbar/PublicNavbar.vue';

export default {
  components: {
    PublicNavbar
  },
  data() {
    return {
      email: "",
      errorMessage: "",
      successMessage: "",
      isSubmitting: false,
    };
  },
  methods: {
    async recoverPassword() {
      try {
        this.errorMessage = "";
        this.successMessage = "";
        this.isSubmitting = true;
        logger.debug('Password recovery submit', { email: this.email, route: this.$route.path });
        // Obtener y validar el puerto actual del frontend
        const frontendPortStr = this.getFrontendPort();
        const frontendPortNum = Number(frontendPortStr);
        const isValidPort = VALID_FRONTEND_PORTS.includes(frontendPortStr) || VALID_FRONTEND_PORTS.includes(frontendPortNum);
        if (!isValidPort) {
          throw new Error("Invalid frontend port");
        }

        // Enviar la solicitud con la cabecera personalizada
        await axios.post(
          `${API_BASE_URL}/api/auth/forgot-password`,
          {
            email: this.email,
          },
          {
            headers: {
              "X-Frontend-Port": frontendPortStr,
            },
          }
        );

        this.successMessage = 'Se ha enviado un enlace de restablecimiento al correo indicado.';
      } catch (error) {
        const status = error.response?.status;
        const data = error.response?.data || {};
        const backendMessage = data.message || data.error;
        const detailMessage = Array.isArray(data.details) ? data.details[0]?.message : undefined;

        if (status === 404 && backendMessage) {
          logger.warn('Recover password - usuario no encontrado', { email: this.email, message: backendMessage });
          this.errorMessage = backendMessage;
        } else if (backendMessage || detailMessage) {
          logger.warn('Recover password - error de validación', { email: this.email, message: backendMessage, detail: detailMessage });
          this.errorMessage = detailMessage || backendMessage;
        } else {
          logger.error(error);
          this.errorMessage = 'Error al intentar recuperar la contraseña.';
        }
      } finally {
        this.isSubmitting = false;
      }
    },
    getFrontendPort() {
      const port = window.location.port;
      if (port && port !== "0") {
        return port;
      }
      // Si no hay puerto explícito (80/443), devolver el estándar según el protocolo (nginx)
      const isHttps = window.location.protocol === "https:";
      return isHttps ? "443" : "80";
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
