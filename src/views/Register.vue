<template>
  <div class="flex justify-center items-center h-screen bg-white">
    <div class="p-8 rounded-lg shadow-md text-center w-96">
      <h2 class="text-3xl mb-8">Registro</h2>
      <form @submit.prevent="register">
        <div class="mb-6 text-left">
          <label for="username" class="block font-bold text-lg mb-2">Usuario:</label>
          <input type="text" id="username" v-model="username" required
            class="w-full px-4 py-3 border border-gray-300 rounded-md text-lg">
        </div>
        <div class="mb-6 text-left">
          <label for="email" class="block font-bold text-lg mb-2">Correo Electrónico:</label>
          <input type="email" id="email" v-model="email" required
            class="w-full px-4 py-3 border border-gray-300 rounded-md text-lg">
        </div>
        <div class="mb-6 text-left">
          <label for="password" class="block font-bold text-lg mb-2">Contraseña:</label>
          <input type="password" id="password" v-model="password" required
            class="w-full px-4 py-3 border border-gray-300 rounded-md text-lg">
        </div>
        <button type="submit" class="w-full px-4 py-3 bg-green-500 text-white rounded-md text-lg">Registrarse</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      email: '',
      password: ''
    };
  },
  methods: {
    register() {
      // Aquí puedes agregar la lógica para registrar al usuario
      console.log('Usuario:', this.username);
      console.log('Correo Electrónico:', this.email);
      console.log('Contraseña:', this.password);
      // Luego puedes redirigir al usuario a otra página usando Vue Router
    }
  }
}
</script>
