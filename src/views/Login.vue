<template>
  <div class="flex justify-center items-center h-screen bg-white">
    <div class="p-8 rounded-lg shadow-md text-center w-96">
      <h2 class="mb-6 text-2xl">Login</h2>
      <form @submit.prevent="login">
        <div class="mb-6 text-left">
          <label for="username" class="block mb-2 font-bold">Usuario:</label>
          <input type="text" id="username" v-model="username" required
            class="w-full px-3 py-2 border border-gray-300 rounded-md text-lg">
        </div>
        <div class="mb-6 text-left">
          <label for="password" class="block mb-2 font-bold">Contraseña:</label>
          <input type="password" id="password" v-model="password" required
            class="w-full px-3 py-2 border border-gray-300 rounded-md text-lg">
        </div>
        <router-link to="/home" class="block w-full">
          <button type="submit" class="w-full px-3 py-2 bg-blue-500 text-white rounded-md text-lg">Iniciar sesión</button>
        </router-link>

      </form>
      <p class="mt-4">
        <router-link to="/register" class="text-blue-500">¿No tienes una cuenta? Regístrate</router-link>
      </p>
      <p>
        <router-link to="/password-recovery" class="text-blue-500">¿Olvidaste tu contraseña?</router-link>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: ''
    };
  },
  methods: {
    login() {
      console.log('Usuario:', this.username);
      console.log('Contraseña:', this.password);

    }
  }
}
</script>
