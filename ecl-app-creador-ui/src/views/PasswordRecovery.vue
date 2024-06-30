<template>
  <div class="flex justify-center items-center h-screen bg-white">
    <div class="p-8 rounded-lg shadow-md text-center w-96">
      <h2 class="text-2xl mb-6">Recuperar Contraseña</h2>
      <form @submit.prevent="recoverPassword">
        <div class="mb-6 text-left">
          <label for="email" class="block font-bold mb-1">Correo Electrónico:</label>
          <input type="email" id="email" v-model="email" required
            class="w-full px-3 py-2 border border-gray-300 rounded-md">
        </div>
        <button type="submit" class="w-full px-3 py-2 bg-yellow-500 text-white rounded-md">Recuperar Contraseña</button>
      </form>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      email: ''
    };
  },
  methods: {
    async recoverPassword() {
      try {
        const response = await axios.post('http://localhost:3000/api/auth/forgot-password', {
          email: this.email
        });
        console.log('Correo de recuperación enviado:', response.data);
        // Aquí podrías mostrar un mensaje al usuario confirmando que se ha enviado el correo
      } catch (error) {
        console.error('Error al enviar correo de recuperación:', error.response.data);
        // Aquí podrías manejar el error y mostrar un mensaje al usuario
      }
    }
  }
}
</script>
