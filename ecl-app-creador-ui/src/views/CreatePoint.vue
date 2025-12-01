<template>
    <div class="bg-gray-100 pb-6" style="background-image: url('/fondo1.avif');">
        <Navbar />

        <div class="container mx-auto border rounded-lg px-6 py-8 bg-white mt-3 relative z-20 max-w-full lg:w-3/4">
            <h2 class="text-2xl font-bold mb-4">Crear Nuevo Punto de Acopio</h2>
            <div v-if="notification.message" :class="notification.type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700'" class="border px-4 py-3 rounded relative" role="alert">
                <span class="block sm:inline">{{ notification.message }}</span>
            </div>
            <hr class="border-l-2 border-gray-300 w-full pb-4">

            <div class="flex flex-col lg:flex-row">
                <form @submit.prevent="handleSubmit" class="w-full lg:w-1/2 lg:pr-4">
                    <div class="mb-4">
                        <label for="name" class="block text-gray-700 text-lg">Nombre:</label>
                        <input type="text" id="name" v-model="form.name"
                            class="w-full border-2 border-gray-300 p-2 rounded-lg" required>
                    </div>

                    <div class="mb-4">
                        <label for="description" class="block text-gray-700 text-lg">Descripción:</label>
                        <textarea id="description" v-model="form.description"
                            class="w-full border-2 border-gray-300 p-2 rounded-lg" required></textarea>
                    </div>

                    <div class="mb-4">
                        <label for="image" class="block text-gray-700 text-lg">Imagen:</label>
                        <input type="file" id="image" @change="handleImageChange" accept="image/*" class="mb-2">
                        <img v-if="form.imagePreview" :src="form.imagePreview" alt="Preview de la imagen seleccionada"
                            class="mb-2 max-w-full max-h-64">
                    </div>

                    <div class="mb-4">
                        <p class="block text-gray-700 text-lg mb-2">Ubicación:</p>
                        <p class="border rounded-lm p-2">Latitud: {{ form.latlng[0] }}, Longitud: {{ form.latlng[1] }}</p>
                    </div>

                    <div class="mb-4">
                        <label for="resources" class="block text-gray-700 mb-2">Recursos necesarios:</label>
                        <hr class="border-l-2 border-gray-300 w-1/2 pb-4">
                        <div>
                            <input type="checkbox" id="ropa" value="ropa" v-model="form.resources">
                            <label for="ropa" class="ml-2">Ropa</label><br>
                            <input type="checkbox" id="comida" value="comida" v-model="form.resources">
                            <label for="comida" class="ml-2">Comida</label><br>
                            <input type="checkbox" id="alimento" value="alimento" v-model="form.resources">
                            <label for="alimento" class="ml-2">Alimento para mascota</label><br>
                            <input type="checkbox" id="herramientas" value="herramientas" v-model="form.resources">
                            <label for="herramientas" class="ml-2">Herramientas</label><br>
                        </div>
                    </div>

                    <button type="submit" class="btn-primary">Guardar Punto de Acopio</button>
                </form>

                <div class="w-full lg:w-1/2 mt-4 lg:mt-0">
                    <div id="map" class="h-64 lg:h-200"></div>
                </div>
            </div>
        </div>
    </div>
</template>


<script>
import { inject } from 'vue';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/navbar/Navbar.vue';
import { MapConfig } from '../config/MapConfig.js';
import logger from '../utils/logger.js';

export default {
    components: {
        Navbar
    },
    setup() {
        const apiService = inject('apiService');
        const mapService = inject('mapService');
        return { apiService, mapService };
    },
    data() {
        return {
            form: {
                name: '',
                description: '',
                latlng: MapConfig.DEFAULT_COORDINATES, // Coordenadas iniciales por defecto
                resources: [], // Array para almacenar recursos seleccionados
                image: null, // Variable para almacenar la imagen seleccionada
                imagePreview: null // Variable para almacenar la vista previa de la imagen
            },
            map: null,
            marker: null,
            notification: { message: '', type: '' }
        };
    },
    methods: {
        initMap() {
            logger.debug('Inicializando el mapa...');
            this.map = this.mapService.initializeMap('map', this.form.latlng, MapConfig.DEFAULT_MAP_ZOOM);
            if (this.map) {
                this.marker = this.mapService.addDraggableMarker(this.map, this.form.latlng, 'Arrastra para seleccionar la ubicación');
                this.marker.on('dragend', this.updateLatLng);
            }
        },
        updateLatLng() {
            logger.debug('Actualizando coordenadas...');
            this.form.latlng = [this.marker.getLatLng().lat, this.marker.getLatLng().lng];
            logger.debug('Nuevas coordenadas:', this.form.latlng);
        },
        handleImageChange(event) {
            const file = event.target.files[0];
            logger.debug('Imagen seleccionada:', file);
            if (file) {
                this.form.image = file;
                const reader = new FileReader();
                reader.onload = (e) => {
                    this.form.imagePreview = e.target.result;
                    logger.debug('Vista previa de la imagen:', this.form.imagePreview);
                };
                reader.readAsDataURL(file);
            }
        },
        async handleSubmit() {
            try {
                logger.debug('Enviando formulario...');
                const formData = new FormData();
                formData.append('name', this.form.name);
                formData.append('description', this.form.description);
                formData.append('coordinates', JSON.stringify(this.form.latlng));
                formData.append('resources', this.form.resources.join(','));
                if (this.form.image) {
                    formData.append('image', this.form.image);
                }

                await this.apiService.post('/api/maps/', formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });

                this.notification = { message: '¡Punto de acopio guardado exitosamente!', type: 'success' };
                this.resetForm();
            } catch (error) {
                logger.error('Error al guardar el punto de acopio:', error);
                
                let errorMessage = 'Error al guardar el punto de acopio.';
                
                if (error.response && error.response.data) {
                    const data = error.response.data;
                    
                    // Check for validation details
                    if (data.details && Array.isArray(data.details)) {
                        const descriptionError = data.details.find(d => d.field === 'description');
                        if (descriptionError) {
                            errorMessage = 'La descripción contiene caracteres no permitidos (ej. saltos de línea) o excede el largo máximo.';
                        } else {
                             // Join all error messages if not description specific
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
                
                this.notification = { message: errorMessage, type: 'error' };
                
                // Scroll to top to ensure user sees the error
                window.scrollTo({ top: 0, behavior: 'smooth' });
                
            } finally {
                // Only auto-clear success messages, let errors persist until user fixes them
                if (this.notification.type === 'success') {
                    setTimeout(() => {
                        this.notification.message = '';
                    }, 5000);
                }
            }
        },
        resetForm() {
            logger.debug('Reseteando formulario...');
            this.form.name = '';
            this.form.description = '';
            this.form.latlng = MapConfig.DEFAULT_COORDINATES;
            this.form.resources = [];
            this.form.image = null;
            this.form.imagePreview = null;
            this.marker.setLatLng(this.form.latlng);
            this.map.setView(this.form.latlng, MapConfig.DEFAULT_MAP_ZOOM);
        }
    },
    mounted() {
        logger.debug('Componente montado...');
        this.initMap();
    }
}
</script>

<style scoped>
#map {
    width: 100%;
    height: 400px;
    /* Ajusta la altura del mapa según tus necesidades */
}
</style>
