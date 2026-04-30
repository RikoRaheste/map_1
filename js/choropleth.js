// Basic Map Setup
let map = L.map('map').setView([58.373523, 26.716045], 12)

// Raster Tile Layer
const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: 'OpenStreetMap contributors'
})
osm.addTo(map)

let celltowerData

async function loadCelltowers(url) {
  const response = await fetch(url)
  celltowerData = await response.json()
}

loadCelltowers('geojson/tartu_city_celltowers_edu.geojson')

// --- defaultMapSettings Function ---
function defaultMapSettings() {
  map.setView([58.373523, 26.716045], 12)
}

// add geoJSON layer
addGeoJson('geojson/tartu_city_districts_edu.geojson')

// add geoJSON layer
async function addGeoJson(url) {
  const response = await fetch(url)
  const data = await response.json()
  L.choropleth(data, {
    valueProperty: 'TOWERS',
    scale: ['#ffffff','#e89638'],
    steps: 5,
    mode: 'q', // q for quantile, e for equidistant
    style: {
      color: '#fff',
      weight: 1.5,
      fillOpacity: 0.8,
    },
    onEachFeature: function (feature, layer) {
      layer.bindPopup(
        'District: ' + feature.properties.NIMI +
        '<br>Cell towers: ' + feature.properties.TOWERS)
    },
  }).addTo(map)
}