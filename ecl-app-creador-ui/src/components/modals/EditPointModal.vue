<template>
    <div class="fixed z-10 inset-0 overflow-y-auto">
        <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <!-- Fondo oscuro del modal -->
            <div class="fixed inset-0 transition-opacity" aria-hidden="true">
                <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <!-- Contenido del modal -->
            <div
                class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 relative">
                    <!-- Botón "X" para cerrar -->
                    <button @click="cancelEdit"
                        class="absolute top-0 right-0 m-4 text-gray-500 hover:text-gray-700 focus:outline-none">
                        <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12">
                            </path>
                        </svg>
                    </button>
                    <div v-if="error" class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
                        <p class="font-bold">Error</p>
                        <p>{{ error }}</p>
                    </div>
                    <h3 class="text-lg font-medium text-gray-900 mb-4">Editar Punto de Acopio</h3>
                    <!-- Mostrar formulario de edición -->
                    <div class="mb-4">
                        <label for="edit-name" class="block text-sm font-medium text-gray-700">Nombre:</label>
                        <input type="text" id="edit-name" v-model="editForm.name"
                            class="w-full border-2 border-gray-300 p-2 rounded-lg" required>
                    </div>
                    <div class="mb-4">
                        <label for="edit-description" class="block text-sm font-medium text-gray-700">Descripción:</label>
                        <textarea id="edit-description" v-model="editForm.description"
                            class="w-full border-2 border-gray-300 p-2 rounded-lg" required></textarea>
                    </div>
                    <div class="mb-4">
                        <label for="edit-map" class="block text-sm font-medium text-gray-700 mb-2">Seleccionar nueva
                            ubicación:</label>
                        <!-- Mostrar mapa para seleccionar ubicación -->
                        <div id="edit-map" class="h-200"></div>
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Ubicación Actual:</label>
                        <p class="border rounded-lg p-2">Latitud: {{ editForm.latlng[0] }}, Longitud: {{ editForm.latlng[1]
                        }}</p>
                    </div>
                    <div class="mb-4">
                        <label for="edit-resources" class="block text-sm font-medium text-gray-700 mb-2">Recursos
                            necesarios:</label>
                        <hr class="border-l-2 border-gray-300 w-1/2 pb-4">
                        <div>
                            <input type="checkbox" id="edit-ropa" value="ropa" v-model="editForm.resources">
                            <label for="edit-ropa" class="ml-2">Ropa</label><br>
                            <input type="checkbox" id="edit-comida" value="comida" v-model="editForm.resources">
                            <label for="edit-comida" class="ml-2">Comida</label><br>
                            <input type="checkbox" id="edit-medicinas" value="medicinas" v-model="editForm.resources">
                            <label for="edit-medicinas" class="ml-2">Medicinas</label><br>
                            <input type="checkbox" id="edit-agua" value="agua" v-model="editForm.resources">
                            <label for="edit-agua" class="ml-2">Agua</label>
                        </div>
                    </div>
                </div>
                <div class="bg-gray-40 px-4 py-3 sm:px-6 sm:flex sm:justify-between">
                    <button @click="saveEdit" type="button"
                        class="btn-primary w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-5 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:w-auto sm:text-sm">
                        Guardar
                    </button>
                    <button @click="cancelEdit" type="button"
                        class="btn-custom w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-5 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:w-auto sm:text-sm sm:mr-3">
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
  
<script>
import L from 'leaflet';

export default {
    props: {
        editForm: {
            type: Object,
            required: true
        },
        error: {
            type: String,
            default: ''
        }
    },
    watch: {
        error(newVal) {
            if (newVal) {
                // Scroll to top of modal content
                const modalContent = this.$el.querySelector('.bg-white.px-4');
                if (modalContent) {
                    modalContent.scrollTop = 0;
                    modalContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        }
    },
    methods: {
        saveEdit() {
            this.$emit('updateMap', this.editForm);
        },
        cancelEdit() {
            this.$emit('cancelEdit');
        }
    },
    mounted() {
        // Inicializar el mapa de Leaflet para seleccionar la ubicación
        const map = L.map('edit-map').setView([this.editForm.latlng[0], this.editForm.latlng[1]], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: ''
        }).addTo(map);

        const marker = L.marker([this.editForm.latlng[0], this.editForm.latlng[1]], { draggable: true }).addTo(map);
        marker.on('dragend', () => {
            const newLatLng = [marker.getLatLng().lat, marker.getLatLng().lng];
            this.$emit('updateLatLng', newLatLng);
        });
    }
};
</script>
  
<style scoped>
#edit-map,
.h-200 {
    height: 400px;
    /* Ajusta la altura del mapa según tus necesidades */
    width: 100%;
}
</style>
  