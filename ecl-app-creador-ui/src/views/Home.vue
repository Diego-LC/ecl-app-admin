<template>
    <div class="bg-gray-100">
        <Navbar />

        <div class="container mx-auto border rounded-lg w-5/6 px-6 py-8 bg-white mt-3">
            <h1 class="text-3xl font-bold mb-4">Puntos de Acopio</h1>
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                <div v-for="(image, index) in images" :key="index" class="rounded-lg overflow-hidden shadow-md relative">
                    <div id="map" :ref="'map-' + index" class="w-full h-200 rounded-lg"></div>
                    <div class="flex justify-center mt-2 space-x-2">
                        <button @click="editImage(index)" class="btn-primary">
                            Editar
                        </button>
                        <button @click="deleteImage(index)" class="btn-custom">
                            Borrar
                        </button>
                    </div>
                    <p class="text-center mt-2">Punto de acopio {{ index + 1 }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/navbar/Navbar.vue';

export default {
    components: {
        Navbar
    },
    data() {
        return {
            images: [
                { latlng: [-38.73965, -72.59842] },
                { latlng: [-38.73965, -72.5984] },
                { latlng: [-38.73965, -72.598] },
                { latlng: [-38.73965, -72.592] },
                { latlng: [-38.73965, -72.56] },
                { latlng: [-38.73965, -72.57] },
                { latlng: [-38.73965, -72.] },
                { latlng: [-38.73965, -72.59842] },
                { latlng: [-38.73965, -72.] },
                { latlng: [-38.73965, -72.592] },

            ],
            editingIndex: -1,
            maps: [] // Arreglo para almacenar las instancias de mapa Leaflet
        };
    },
    methods: {
        deleteImage(index) {
            this.images.splice(index, 1);
            this.maps[index].remove(); // Remueve el mapa de Leaflet correspondiente
            this.maps.splice(index, 1); // Remueve la referencia del mapa del arreglo
        },
        initMap(index) {
            // Crea un nuevo mapa en el elemento con referencia 'map-index' y coordenadas iniciales
            const map = L.map(this.$refs['map-' + index][0]).setView(this.images[index].latlng, 13);

            // Añade una capa de mapa base (por ejemplo, OpenStreetMap)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(map);

            // Ejemplo de marcador en las coordenadas iniciales
            L.marker(this.images[index].latlng).addTo(map)
                .bindPopup('Punto de acopio ' + (index + 1))
                .openPopup();

            // Guarda la instancia del mapa en el arreglo 'maps'
            this.maps[index] = map;
        },
        editImage(index) {
            // Establece el índice del punto de acopio que se está editando
            this.editingIndex = index;
            // Navega a la página de edición con el índice como parámetro
            this.$router.push({ name: 'edit-point', params: { index: index } });
        }
    },
    mounted() {
        // Inicializa todos los mapas cuando el componente está montado
        this.images.forEach((image, index) => {
            this.initMap(index);
        });
    },
    updated() {
        // Re-inicializa todos los mapas cuando la vista es actualizada
        this.images.forEach((image, index) => {
            if (this.maps[index]) {
                this.maps[index].remove(); // Remueve el mapa existente para evitar duplicados
            }
            this.initMap(index); // Inicializa nuevamente el mapa
        });
    }
}
</script>

<style scoped>
/* Ajusta los estilos según sea necesario */
#map {
    width: 100%;
    height: 200px;
    /* Ajusta la altura del mapa según tus necesidades */
}
</style>
