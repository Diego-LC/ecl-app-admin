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
            <EditPointModal v-if="editingIndex !== -1" :editForm="editForm" :error="modalError" @updateMap="updateMap" @cancelEdit="cancelEdit"
                @updateLatLng="updateLatLng" />
            
            <!-- Modal de confirmación para eliminar -->
            <DeleteConfirmModal 
                :isOpen="deleteConfirmOpen" 
                :pointName="pointToDelete?.name || ''"
                @confirm="confirmDelete"
                @cancel="cancelDelete" />
        </div>
    </div>
</template>
  
<script>
import { inject } from 'vue';
import 'leaflet/dist/leaflet.css';
import EditPointModal from '../components/modals/EditPointModal.vue';
import DeleteConfirmModal from '../components/modals/DeleteConfirmModal.vue';
import Navbar from '../components/navbar/Navbar.vue';
import logger from '../utils/logger.js';

export default {
    components: {
        Navbar,
        EditPointModal,
        DeleteConfirmModal
    },
    setup() {
        const apiService = inject('apiService');
        const mapService = inject('mapService');
        return { apiService, mapService };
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
            mapInstances: [], // Array para almacenar las instancias de mapa
            modalError: '', // Estado para el error del modal
            deleteConfirmOpen: false, // Estado del modal de confirmación
            pointToDelete: null // Punto que se va a eliminar
        };
    },
    methods: {
        async fetchData() {
            try {
                this.maps = await this.apiService.get('/api/maps');
                this.$nextTick(() => {
                    this.initMaps();
                });
            } catch (error) {
                logger.error('Error al obtener los puntos de acopio:', error);
            }
        },
        initMaps() {
            this.maps.forEach((map, index) => {
                const mapElement = document.getElementById(`map-${index}`);
                if (mapElement) {
                    const mapInstance = this.mapService.initializeMap(`map-${index}`, map.coordinates, 13);
                    if (mapInstance) {
                        this.mapService.addDraggableMarker(mapInstance, map.coordinates, map.name);
                        this.mapInstances.push(mapInstance);
                    }
                }
            });
        },
        editMap(index) {
            this.editingIndex = index;
            this.modalError = ''; // Limpiar error al abrir
            const map = this.maps[index];
            this.editForm._id = map._id;
            this.editForm.name = map.name;
            this.editForm.description = map.description;
            this.editForm.latlng = map.coordinates;
            this.editForm.resources = map.resources;
        },
        async updateMap(updatedForm) {
            this.modalError = ''; // Limpiar error previo
            try {
                const response = await this.apiService.put(`/api/maps/${updatedForm._id}`, {
                    name: updatedForm.name,
                    description: updatedForm.description,
                    coordinates: updatedForm.latlng,
                    resources: updatedForm.resources
                });
                logger.info('Mapa actualizado correctamente:', response);
                this.maps[this.editingIndex].name = updatedForm.name;
                this.maps[this.editingIndex].description = updatedForm.description;
                this.maps[this.editingIndex].coordinates = updatedForm.latlng;
                this.maps[this.editingIndex].resources = updatedForm.resources;
                this.cancelEdit();
            } catch (error) {
                logger.error('Error al actualizar el punto de acopio:', error);
                
                let errorMessage = 'Error al actualizar el punto de acopio.';
                
                if (error.response && error.response.data) {
                    const data = error.response.data;
                    
                    if (data.details && Array.isArray(data.details)) {
                        const descriptionError = data.details.find(d => d.field === 'description');
                        if (descriptionError) {
                            errorMessage = 'La descripción contiene caracteres no permitidos (ej. saltos de línea) o excede el largo máximo.';
                        } else {
                            errorMessage = data.details.map(d => d.message).join('. ');
                        }
                    } else if (data.message) {
                        errorMessage = data.message;
                    } else if (data.error) {
                        errorMessage = data.error;
                    }
                } else if (error.message) {
                    errorMessage = error.message;
                }
                
                this.modalError = errorMessage;
            }
        },
        cancelEdit() {
            this.editingIndex = -1;
            this.modalError = '';
            this.editForm._id = '';
            this.editForm.name = '';
            this.editForm.description = '';
            this.editForm.latlng = [];
            this.editForm.resources = [];
            for (const instance of this.mapInstances) {
                if (instance) {
                    instance.remove();
                }
            }
            this.mapInstances = [];
            this.fetchData();
        },
        async deleteMap(index) {
            // Guardar el punto a eliminar y abrir modal de confirmación
            this.pointToDelete = { ...this.maps[index], index };
            this.deleteConfirmOpen = true;
        },
        async confirmDelete() {
            // Ejecutar la eliminación
            const mapId = this.pointToDelete._id;
            const index = this.pointToDelete.index;
            
            try {
                await this.apiService.delete(`/api/maps/${mapId}`);
                logger.info('Mapa eliminado correctamente');
                this.maps.splice(index, 1);
                this.deleteConfirmOpen = false;
                this.pointToDelete = null;
            } catch (error) {
                logger.error('Error al eliminar el punto de acopio:', error);
                this.deleteConfirmOpen = false;
                this.pointToDelete = null;
            }
        },
        cancelDelete() {
            // Cancelar la eliminación
            this.deleteConfirmOpen = false;
            this.pointToDelete = null;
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
