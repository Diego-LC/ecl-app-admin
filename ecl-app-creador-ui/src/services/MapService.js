import L from 'leaflet';

export class MapService {
  initializeMap(elementId, coordinates, zoom) {
    const mapElement = document.getElementById(elementId);
    if (mapElement) {
      const map = L.map(elementId).setView(coordinates, zoom);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: ''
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
