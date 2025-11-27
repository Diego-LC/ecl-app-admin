<template>
    <div class="bg-gray-100">
        <Navbar />

        <div class="container mx-auto border rounded-lg w-5/6 px-6 py-8 bg-white mt-3">
            <h1 class="text-3xl font-bold mb-4">Editar Punto de Acopio</h1>

            <form @submit.prevent="saveChanges">
                <div class="mb-4">
                    <label class="block text-sm font-medium text-gray-700">Latitud</label>
                    <input v-model="editedLatLng[0]" type="number" step="any" class="input-field" required />
                </div>

                <div class="mb-4">
                    <label class="block text-sm font-medium text-gray-700">Longitud</label>
                    <input v-model="editedLatLng[1]" type="number" step="any" class="input-field" required />
                </div>

                <div class="flex justify-end">
                    <button type="submit" class="btn-primary">Guardar Cambios</button>
                </div>
            </form>
        </div>
    </div>
</template>
  
<script>
import Navbar from '../components/navbar/Navbar.vue';

export default {
    components: {
        Navbar
    },
    props: {
        index: {
            type: Number,
            required: true
        }
    },
    data() {
        return {
            editedLatLng: [] // Array para almacenar las coordenadas editadas
        };
    },
    created() {
        // Obtener las coordenadas actuales del punto de acopio seleccionado
        this.editedLatLng = [...this.$store.state.images[this.index].latlng];
    },
    methods: {
        saveChanges() {
            // Guardar los cambios de coordenadas en el estado global o enviar al servidor
            this.$store.commit('updateLatLng', { index: this.index, latlng: this.editedLatLng });

            // Redirigir de regreso a la lista de puntos de acopio después de guardar cambios
            this.$router.push({ name: 'PuntosDeAcopio' });
        }
    }
};
</script>
  
<style scoped>
/* Estilos adicionales según necesidades */
.input-field {
    border: 1px solid #ccc;
    padding: 8px;
    width: 100%;
    font-size: 14px;
}
</style>
  