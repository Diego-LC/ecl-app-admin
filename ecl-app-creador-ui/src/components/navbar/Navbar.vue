<template>
    <nav class="bg-blue-500 p-4">
        <div class="container mx-auto flex justify-between items-center">
            <router-link to="/home"
                class="flex items-center transition-all duration-300 ease-in-out transform hover:scale-105">
                <div class="text-white text-4xl font-semibold px-24">
                    ECL
                    <p class="px-0 text-sm">Emergencias Chile</p>
                </div>
            </router-link>

            <button @click="toggleMenu" class="block lg:hidden text-white focus:outline-none">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
            </button>

            <div v-if="$route.path === '/home'" :class="{ 'hidden': !isMenuOpen, 'block': isMenuOpen }"
                class="w-full lg:flex lg:items-center lg:w-auto">
                <div class="lg:flex lg:space-x-4">
                    <!-- Mensaje de bienvenida -->

                </div>
            </div>

            <div class="flex items-center ml-4 mx-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="size-6 text-white mr-2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>

                <span class="text-white">Bienvenido : {{ usuario }}</span>
            </div>

        </div>

        <div class="container mx-auto mt-4 hidden lg:flex justify-end space-x-4">
            <router-link to="/create-point"
                class="text-white font-bold px-3 py-2 hover:bg-yellow-600 border rounded-md text-base">
                Crear puntos de Acopio
            </router-link>

            <button @click="logout" class="text-white font-bold px-3 py-2 border hover:bg-red-700 rounded-md text-base">
                Cerrar sesión
            </button>
        </div>

        <!-- Capa de fondo oscuro para el menú desplegable en pantallas pequeñas -->
        <div :class="{ 'hidden': !isMenuOpen, 'block': isMenuOpen }"
            class="fixed inset-0 bg-blue-500 bg-opacity-95 flex flex-col items-center justify-center z-50 lg:hidden">
            <button @click="toggleMenu" class="absolute top-4 right-4 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
            </button>
            <router-link to="/home" @click="toggleMenu"
                class="block text-white  hover:bg-blue-700 w-60 text-center px-3 py-2 rounded-md text-2xl font-medium">
                Home
            </router-link>
            <router-link to="/create-point" @click="toggleMenu"
                class="block text-white  mt-3 w-60 hover:bg-blue-700 px-3 py-2 rounded-md text-2xl font-medium">
                Puntos de Acopio
            </router-link>
            <router-link to="/" @click="toggleMenu"
                class="block text-white  mt-3 w-60 hover:bg-red-600 text-center px-3 py-2 rounded-md text-2xl font-medium">
                Cerrar sesión
            </router-link>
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
        usuario: '' // Inicialmente vacío
      };
    },
    methods: {
      toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        if (this.isMenuOpen) {
          document.body.classList.add('no-scroll'); // Evita el desplazamiento de la página
        } else {
          document.body.classList.remove('no-scroll');
        }
      },
      logout() {
        this.authService.logout(); // Lógica para cerrar sesión
        this.$router.push('/login');
      }
    },
    mounted() {
      const user = this.authService.getUser();
      if (user) {
        this.usuario = user.name; // Establecer el nombre del usuario desde sessionStorage
      }
    }
  };
  </script>

<style scoped>
.no-scroll {
    overflow: hidden;
    /* Evita el desplazamiento de la página */
}
</style>
