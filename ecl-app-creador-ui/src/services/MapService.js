import L from 'leaflet';
import { MapConfig } from '../config/MapConfig.js';

export class MapService {
  initializeMap(elementId, coordinates, zoom) {
    const mapElement = document.getElementById(elementId);
    if (mapElement) {
      const map = L.map(elementId).setView(coordinates, zoom);
      L.tileLayer(MapConfig.TILE_LAYER_URL, {
        attribution: MapConfig.TILE_LAYER_ATTRIBUTION
      }).addTo(map);
      return map;
    }
    return null;
  }

  addDraggableMarker(map, coordinates, popupText) {
    const marker = L.marker(coordinates, { draggable: true }).addTo(map)
      .bindPopup(popupText)
      .openPopup();
    return marker;
  }
}
