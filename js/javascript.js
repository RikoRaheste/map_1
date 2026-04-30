let map = L.map('map').setView([58.373523, 26.716045], 12)
const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: 'OpenStreetMap contributors',
})

osm.addTo(map)

// add geoJSON polygons layer*
async function addDistrictsGeoJson(url) {
  const response = await fetch(url)
  const data = await response.json()
  const polygons = L.geoJson(data)
  polygons.addTo(map)
}
addDistrictsGeoJson('geojson/tartu_city_districts_edu.geojson')

// add popup to each feature
function popUPinfo(feature, layer) {
  layer.bindPopup(feature.properties.NIMI)
}

// add geoJSON polygons layer
async function addDistrictsGeoJson(url) {
  const response = await fetch(url)
  const data = await response.json()
  const polygons = L.geoJson(data, {
    onEachFeature: popUPinfo,
  })
  polygons.addTo(map)
}

// get color from feature property
function getColor(property) {
  switch (property) {
    case 1:  return '#e6194b' // Variku
    case 2:  return '#3cb44b' // Ropka
    case 3:  return '#4363d8' // Vaksali
    case 4:  return '#f58231' // Karlova
    case 5:  return '#911eb4' // Tähtvere
    case 6:  return '#46f0f0' // Veeriku
    case 7:  return '#f032e6' // Ihast(e)
    case 8:  return '#bcf60c' // Tammelinna
    case 9:  return '#fabebe' // Ränilinna
    case 10: return '#008080' // Ropka tööstuse
    case 11: return '#e6beff' // Kesklinna
    case 12: return '#9a6324' // Supilinna
    case 13: return '#fffac8' // Raadi-Kruusamäe
    case 14: return '#800000' // Jaamamõisa
    case 15: return '#aaffc3' // Annelinna
    case 16: return '#808000' // Ülejõe
    case 17: return '#ffd8b1' // Maarjamõisa
    case 30: return '#000075' // Kvissentali
    default: return '#ffffff'
  }
}

// polygon style
function polygonStyle(feature) {
  return {
    fillColor: getColor(feature.properties.OBJECTID),
    fillOpacity: 0.5,
    weight: 1,
    opacity: 1,
    color: 'grey',
  }
}

async function addDistrictsGeoJson(url) {
  const response = await fetch(url)
  const data = await response.json()
  const polygons = L.geoJson(data, {
    onEachFeature: popUPinfo,
    style: polygonStyle,
  })
  polygons.addTo(map)
}
// add geoJSON points layer*
async function addCelltowersGeoJson(url) {
  const response = await fetch(url)
  const data = await response.json()
  const markers = L.geoJson(data)
  markers.addTo(map)
}
addCelltowersGeoJson('geojson/tartu_city_celltowers_edu.geojson')
function createCircle(feature, latlng) {
  let options = {
    radius: 5,
    fillColor: 'red',
    fillOpacity: 0.5,
    color: 'red',
    weight: 1,
    opacity: 1,
  }
  return L.circleMarker(latlng, options)
}
async function addCelltowersGeoJson(url) {
  const response = await fetch(url)
  const data = await response.json()
  const circles = L.geoJson(data, {
    pointToLayer: createCircle,
  })
  circles.addTo(map)
}
// add geoJSON layer
async function addCelltowersGeoJson(url) {
  const response = await fetch(url)
  const data = await response.json()
  const markers = L.geoJson(data)
  const clusters = L.markerClusterGroup()
  clusters.addLayer(markers)
  clusters.addTo(map)
}
// default map settings
function defaultMapSettings() {
  map.setView([58.373523, 26.716045], 12)
}