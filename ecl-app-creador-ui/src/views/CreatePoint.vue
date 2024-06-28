<template>
    <div class="bg-gray-100 pb-6">
        <Navbar />

        <div class="container mx-auto border rounded-lg w-3/4 px-6 py-8 bg-white mt-3">
            <h2 class="text-2xl font-bold mb-4 ">Crear Nuevo Punto de Acopio</h2>
            <hr class="border-l-2 border-gray-300  w-full pb-4">

            <div class="flex">
                <form @submit.prevent="handleSubmit" class="w-1/2 pr-4">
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

                <div class="w-1/2">
                    <div id="map" class="h-200"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/navbar/Navbar.vue';

export default {
    components: {
        Navbar
    },
    data() {
        return {
            form: {
                name: '',
                description: '',
                latlng: [-38.73965, -72.59842], // Coordenadas iniciales por defecto
                resources: [] // Array para almacenar recursos seleccionados
            },
            map: null,
            marker: null
        };
    },
    methods: {
        initMap() {
            this.map = L.map('map').setView(this.form.latlng, 13);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(this.map);

            this.marker = L.marker(this.form.latlng, { draggable: true }).addTo(this.map)
                .bindPopup('Arrastra para seleccionar la ubicación')
                .openPopup();

            this.marker.on('dragend', this.updateLatLng);
        },
        updateLatLng() {
            this.form.latlng = [this.marker.getLatLng().lat, this.marker.getLatLng().lng];
        },
        async handleSubmit() {
            try {
                const response = await axios.post('http://localhost:3000/api/maps/', {
                    name: this.form.name,
                    description: this.form.description,
                    coordinates: this.form.latlng, // Enviar las coordenadas al backend
                    resources: this.form.resources
                });
                console.log('Respuesta del servidor:', response.data);

                // Manejar la respuesta del servidor según sea necesario
                alert('Punto de acopio guardado exitosamente!');

                // Resetea el formulario después de guardar
                this.resetForm();
            } catch (error) {
                console.error('Error al guardar el punto de acopio:', error);
                // Manejar el error (mostrar mensaje al usuario, etc.)
            }
        },
        resetForm() {
            this.form.name = '';
            this.form.description = '';
            this.form.latlng = [-38.73965, -72.59842];
            this.form.resources = [];
            this.marker.setLatLng(this.form.latlng);
            this.map.setView(this.form.latlng, 13);
        }
    },
    mounted() {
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
