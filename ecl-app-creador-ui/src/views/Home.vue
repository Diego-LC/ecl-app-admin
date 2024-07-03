<template>
    <div class="bg-gray-100 min-h-screen relative overflow-hidden">
        <!-- Fondo difuminado fijo -->
        <div class="absolute inset-0 bg-cover bg-center z-0 bg-blue-100"
            style="background-image: url('/fondo1.avif'); filter: blur(11px);"></div>

        <!-- Contenido principal -->
        <div class="relative z-10">
            <Navbar />
            <div
                class="container mx-auto border rounded-lg w-full sm:w-5/6 px-4 sm:px-6 py-6 sm:py-8 bg-white bg-opacity-95 mt-3">
                <h1 class="text-2xl sm:text-3xl font-bold mb-4">Puntos de Acopio</h1>
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                    <div v-for="(map, index) in maps" :key="index" class="rounded-lg overflow-hidden shadow-md relative">
                        <div :id="'map-' + index" class="w-full h-52 sm:h-64 rounded-lg relative z-10"
                            :style="{ 'pointer-events': editingIndex !== -1 ? 'none' : 'auto' }">
                        </div>
                        <div class="flex justify-center mt-2 space-x-2">
                            <button @click="editMap(index)" :disabled="editingIndex !== -1"
                                class="btn-primary">Editar</button>
                            <button @click="deleteMap(index)" :disabled="editingIndex !== -1"
                                class="btn-custom">Borrar</button>
                        </div>
                        <hr class="m-2 w-75 mx-auto">
                        <p class="text-center mt-2">{{ map.name }}</p>
                        <hr>
                    </div>
                </div>
            </div>

            <!-- Modal para editar puntos de acopio -->
            <EditPointModal v-if="editingIndex !== -1" :editForm="editForm" @updateMap="updateMap" @cancelEdit="cancelEdit"
                @updateLatLng="updateLatLng" />
        </div>
    </div>
</template>
  
<script>
import axios from 'axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import EditPointModal from '../components/modals/EditPointModal.vue';
import Navbar from '../components/navbar/Navbar.vue';

export default {
    components: {
        Navbar,
        EditPointModal
    },
    data() {
        return {
            maps: [],
            editingIndex: -1,
            editForm: {
                _id: '',
                name: '',
                description: '',
                latlng: [],
                resources: []
            },
            mapInstances: [] // Array para almacenar las instancias de mapa
        };
    },
    methods: {
        async fetchData() {
            try {
                const response = await axios.get('http://200.13.4.195:3000/api/maps');
                this.maps = response.data;
                this.$nextTick(() => {
                    this.initMaps();
                });
            } catch (error) {
                console.error('Error al obtener los puntos de acopio:', error);
            }
        },
        initMaps() {
            this.maps.forEach((map, index) => {
                const mapElement = document.getElementById(`map-${index}`);
                if (mapElement) {
                    const mapInstance = L.map(mapElement).setView(map.coordinates, 13);
                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        attribution: ''
                    }).addTo(mapInstance);
                    L.marker(map.coordinates).addTo(mapInstance)
                        .bindPopup(map.name)
                        .openPopup();
                    this.mapInstances.push(mapInstance); // Agregar la instancia de mapa al array
                } else {
                    console.error(`Elemento de mapa no encontrado para el índice ${index}`);
                }
            });
        },
        editMap(index) {
            this.editingIndex = index;
            const map = this.maps[index];
            this.editForm._id = map._id;
            this.editForm.name = map.name;
            this.editForm.description = map.description;
            this.editForm.latlng = map.coordinates;
            this.editForm.resources = map.resources;
        },
        async updateMap(updatedForm) {
            try {
                const response = await axios.put(`http://200.13.4.195:3000/api/maps/${updatedForm._id}`, {
                    name: updatedForm.name,
                    description: updatedForm.description,
                    coordinates: updatedForm.latlng,
                    resources: updatedForm.resources
                });
                console.log('Mapa actualizado correctamente:', response.data);
                this.maps[this.editingIndex].name = updatedForm.name;
                this.maps[this.editingIndex].description = updatedForm.description;
                this.maps[this.editingIndex].coordinates = updatedForm.latlng;
                this.maps[this.editingIndex].resources = updatedForm.resources;
                this.cancelEdit(); // Llamar a cancelEdit para limpiar y ocultar el modal
            } catch (error) {
                console.error('Error al actualizar el punto de acopio:', error);
            }
        },
        cancelEdit() {
            this.editingIndex = -1; // Reiniciar el índice de edición
            this.editForm._id = '';
            this.editForm.name = '';
            this.editForm.description = '';
            this.editForm.latlng = [];
            this.editForm.resources = [];

            // Limpiar todos los mapInstances
            this.mapInstances.forEach(instance => {
                if (instance) {
                    instance.remove(); // Remover todas las instancias de mapa existentes
                }
            });
            this.mapInstances = []; // Reiniciar el array de instancias de mapa
            this.fetchData();
        },
        deleteMap(index) {
            const mapId = this.maps[index]._id;
            axios.delete(`http://200.13.4.195:3000/api/maps/${mapId}`)
                .then(response => {
                    console.log('Mapa eliminado correctamente:', response.data);
                    this.maps.splice(index, 1);
                })
                .catch(error => {
                    console.error('Error al eliminar el punto de acopio:', error);
                });
        },
        updateLatLng(newLatLng) {
            this.editForm.latlng = newLatLng;
        }
    },
    mounted() {
        this.fetchData();
    }
};
</script>

<style scoped>
.h-52 {
    height: 13rem;
}

.h-64 {
    height: 16rem;


}

.bg-cover-fixed {
    position: fixed;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: -1;
}
</style>
