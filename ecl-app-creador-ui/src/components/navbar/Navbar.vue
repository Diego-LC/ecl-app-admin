<template>
    <nav class="bg-customYellow-default p-4">
        <div class="container mx-auto flex justify-between items-center">
            <router-link to="/home" class="flex items-center transition-all duration-300 ease-in-out transform hover:scale-105">
                <div class="text-white text-4xl font-semibold px-24">
                    ECL
                    <p class="px-0 text-sm">Emergencias Chile</p>
                </div>
            </router-link>

            <button @click="toggleMenu" class="block lg:hidden text-white focus:outline-none">
                <!-- Icono de menú -->
            </button>

            <!-- Contenido para usuarios autenticados -->
            <div v-if="isLoggedIn" class="lg:flex items-center space-x-4">
                <span class="text-white">Bienvenido: {{ usuario }}</span>
                <router-link to="/create-point" class="text-white font-bold px-3 py-2 hover:bg-yellow-600 border rounded-md text-base">
                    Crear puntos de Acopio
                </router-link>
                <button @click="logout" aria-label="logout-button" class="text-white font-bold px-3 py-2 border hover:bg-red-700 rounded-md text-base">
                    Cerrar sesión
                </button>
            </div>

            <!-- Contenido para usuarios no autenticados -->
            <div v-else class="lg:flex items-center space-x-4">
                <router-link to="/login" class="text-white font-bold px-3 py-2 hover:bg-green-600 border rounded-md text-base">
                    Iniciar Sesión
                </router-link>
                <router-link to="/register" class="text-white font-bold px-3 py-2 hover:bg-indigo-600 border rounded-md text-base">
                    Registrarse
                </router-link>
            </div>

        </div>

        <!-- Menú desplegable para móviles -->
        <div v-if="isMenuOpen" class="fixed inset-0 bg-blue-500 bg-opacity-95 flex flex-col items-center justify-center z-50 lg:hidden">
            <!-- Botón de cerrar menú -->
            <div v-if="isLoggedIn">
                <router-link to="/home" @click="toggleMenu" class="block text-white text-2xl font-medium py-2">Home</router-link>
                <router-link to="/create-point" @click="toggleMenu" class="block text-white text-2xl font-medium py-2">Puntos de Acopio</router-link>
                <button @click="logout" aria-label="logout-button" class="block text-white text-2xl font-medium py-2">Cerrar sesión</button>
            </div>
            <div v-else>
                 <router-link to="/login" @click="toggleMenu" class="block text-white text-2xl font-medium py-2">Iniciar Sesión</router-link>
                 <router-link to="/register" @click="toggleMenu" class="block text-white text-2xl font-medium py-2">Registrarse</router-link>
            </div>
        </div>
    </nav>
</template>

<script>
  import { inject } from 'vue';

  export default {
    setup() {
      const authService = inject('authService');
      return { authService };
    },
    data() {
      return {
        isMenuOpen: false,
        usuario: ''
      };
    },
    computed: {
      isLoggedIn() {
        return this.authService.isAuthenticated(); // Corregido de isLoggedIn a isAuthenticated
      }
    },
    methods: {
      toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
      },
      logout() {
        this.authService.logout();
        this.$router.push('/login');
      },
      loadUser() {
        const user = this.authService.getUser();
        if (user) {
          this.usuario = user.name;
        }
      }
    },
    mounted() {
      this.loadUser();
    }
  };
  </script>

<style scoped>
.no-scroll {
    overflow: hidden;
    /* Evita el desplazamiento de la página */
}
</style>
