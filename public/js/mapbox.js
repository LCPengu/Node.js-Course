console.log('hello from this side');
const locations = JSON.parse(document.getElementById('map').dataset.locations);
console.log(locations);
mapboxgl.accessToken =
  'pk.eyJ1IjoicGVuZ3VzYXRhbiIsImEiOiJjbWcxZTdqeGYwbTNtMmlzZGp0ejh2NnY1In0.Z8XixZweejx_TdqUC2GHnQ';

const map = new mapboxgl.Map({
  container: 'map', // container ID
  style: 'mapbox://styles/pengusatan/cmg1ef3pu001n01sc0vg5bhkb',
  scrollZoom: false,
  /* center: [-74.5, 40], // starting position [lng, lat]. Note that lat must be set between -90 and 90
  zoom: 9, // starting zoom */
});

const bounds = new mapboxgl.LngLatBounds();

locations.forEach((loc) => {
  //create marker
  let el = document.createElement('div');
  el.className = 'marker';
  //add marker
  new mapboxgl.Marker({
    element: el,
    anchor: 'bottom',
  })
    .setLngLat(loc.coordinates)
    .addTo(map);
  //add popup
  new mapboxgl.Popup({ offset: 30 })
    .setLngLat(loc.coordinates)
    .setHTML(`<p>Day ${loc.day}: ${loc.description}</p>`)
    .addTo(map);
  //extends map bounds
  bounds.extend(loc.coordinates);
  console.log(loc.coordinates);
});

map.fitBounds(bounds, {
  padding: {
    top: 200,
    bottom: 150,
    left: 100,
    right: 100,
  },
});
