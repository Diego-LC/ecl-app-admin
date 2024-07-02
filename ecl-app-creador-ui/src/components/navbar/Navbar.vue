<template>
    <div>

        <!-- Navbar -->
        <nav class="bg-blue-500 p-4 flex justify-between items-center">
            <!-- Logo a la izquierda -->
            <router-link to="/home"
                class="flex items-center transition-all duration-300 ease-in-out transform hover:scale-105">
                <div class="text-white text-4xl font-semibold px-24">
                    ECL
                    <p class="px-0  text-sm">Emergencias Chile</p>
                </div>

            </router-link>


            <!-- Contenedor para buscador y usuario -->
            <div class="flex items-center">
                <!-- Buscador -->
                <div class="relative flex items-center">
                    <input type="text" placeholder="Buscar"
                        class="px-3 py-2 rounded-full bg-blue-100 text-black focus:outline-none focus:bg-blue-200">
                    <!-- Icono de búsqueda dentro del input -->
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor"
                        class="absolute right-3 top-2/4 transform -translate-y-2/4 h-6 w-6 text-white">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                </div>

                <!-- Icono de usuario a la derecha -->
                <div class="flex items-center ml-4 mx-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-6 text-white mr-2">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                    </svg>

                    <span class="text-white">Bienvenido : Usuario</span>
                </div>
            </div>
        </nav>

        <!-- Menú de navegación -->
        <div class="bg-blue-400 p-2">
            <ul class="flex justify-between py-2 px-16 text-xl">
                <li class="mr-16">
                    <!-- <p><router-link to="/home" class="text-white">Home</router-link></p> -->
                </li>
                <li class="mr-6 btn-warning">
                    <p>
                        <router-link to="/create-point" class="text-white">Crear punto de acopio</router-link>
                    </p>
                </li>
            </ul>
        </div>

    </div>
</template>

<script>
export default {
    data() {
        return {
            isMenuOpen: false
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
            sessionStorage.removeItem('user');            // Lógica para cerrar sesión
            this.$router.push('/login');
        }
    }
};
</script>

<style scoped>
/* Estilos específicos para este componente */
</style>
