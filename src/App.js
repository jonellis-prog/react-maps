"use client";

import logo from './logo.svg';
import './App.css';
// import { MapContainer, Popup, TileLayer, Tooltip } from 'react-leaflet';
import { L } from 'leaflet';


function App() {
  
  var map = L?.map('map').setView([51.505, -0.09], 13); 
  
   L?.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      maxZoom: 19,
      attribution: '&copy; <a href="www.openstreetmap.org">OpenStreetMap</a> contributors'
    }
    ).addTo(map); 

/*   var wmsLayer = L.tileLayer.wms('ows.mundialis.de?', {
    layers: 'TOPO-WMS',
    format: 'image/png',
    transparent: true,
    attribution: 'Mundialis WMS'
    }).addTo(map);
 */
  return (
      <div id="map" className='map'></div>

/*     <MapContainer center={[51.505, -0.09]} zoom={13} scrollWheelZoom={false}>
           <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
    </MapContainer> */
  );
}

export default App;
