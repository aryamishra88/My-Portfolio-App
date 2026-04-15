// import { useState, useEffect } from 'react';
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   useMapEvents,
//   useMap
// } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';

// /* Fix map rendering */
// function FixMap() {
//   const map = useMap();
//   useEffect(() => {
//     setTimeout(() => map.invalidateSize(), 100);
//   }, [map]);
//   return null;
// }

// /* Click map to place marker */
// function MapClick({ setPosition }) {
//   useMapEvents({
//     click(e) {
//       setPosition(e.latlng);
//     }
//   });
//   return null;
// }

// /* Track map stats dynamically */
// function MapStats({ map, setMapCenter, setZoomLevel }) {
//   useEffect(() => {
//     if (!map) return;
//     const updateStats = () => {
//       setMapCenter(map.getCenter());
//       setZoomLevel(map.getZoom());
//     };
//     map.on('move', updateStats);
//     map.on('zoom', updateStats);
//     updateStats();
//     return () => {
//       map.off('move', updateStats);
//       map.off('zoom', updateStats);
//     };
//   }, [map, setMapCenter, setZoomLevel]);
//   return null;
// }

// export default function MapPage() {
//   const [position, setPosition] = useState(null);
//   const [search, setSearch] = useState('');
//   const [city, setCity] = useState('');
//   const [nearbyPlaces, setNearbyPlaces] = useState([]);
//   const [mapInstance, setMapInstance] = useState(null);
//   const [mapCenter, setMapCenter] = useState(null);
//   const [zoomLevel, setZoomLevel] = useState(3);

//   const tileProvider = "Carto Dark"; // can be dynamic later

//   /* Search location */
//   const searchLocation = async () => {
//     if (!search) return;
//     const res = await fetch(
//       `https://nominatim.openstreetmap.org/search?format=json&q=${search}`
//     );
//     const data = await res.json();
//     if (data.length > 0) {
//       const loc = {
//         lat: parseFloat(data[0].lat),
//         lng: parseFloat(data[0].lon)
//       };
//       setPosition(loc);
//       setCity(data[0].display_name);
//       mapInstance?.setView(loc, 14);
//     }
//   };

//   /* Get current location */
//   const getLocation = () => {
//     navigator.geolocation.getCurrentPosition((pos) => {
//       const loc = {
//         lat: pos.coords.latitude,
//         lng: pos.coords.longitude
//       };
//       setPosition(loc);
//       setCity('Current Location');
//       mapInstance?.setView(loc, 14);
//     });
//   };

//   /* Copy coordinates */
//   const copyCoords = () => {
//     if (!position) return;
//     navigator.clipboard.writeText(`${position.lat}, ${position.lng}`);
//     alert('Coordinates copied!');
//   };

//   /* Fetch nearby places (~5km radius) */
//   const fetchNearby = async (lat, lng) => {
//     try {
//       const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=14&addressdetails=1`;
//       const res = await fetch(url);
//       const data = await res.json();
//       const nearby = [];
//       if (data && data.address) {
//         if (data.address.city) nearby.push(data.address.city);
//         else if (data.address.town) nearby.push(data.address.town);
//         else if (data.address.village) nearby.push(data.address.village);
//         else if (data.address.hamlet) nearby.push(data.address.hamlet);
//       }
//       setNearbyPlaces(nearby.length > 0 ? nearby : ['No nearby places']);
//     } catch (err) {
//       setNearbyPlaces(['Error fetching nearby places']);
//     }
//   };

//   useEffect(() => {
//     if (position) fetchNearby(position.lat, position.lng);
//   }, [position]);

//   return (
//     <div style={styles.root}>
//       {/* Aurora Backgrounds */}
//       <div style={styles.bg1}></div>
//       <div style={styles.bg2}></div>

//       {/* Sidebar Dashboard */}
//       <div style={styles.sidebar}>
//         <h2 style={styles.sidebarTitle}>Aether Map</h2>

//         {/* Search */}
//         <div style={styles.searchBox}>
//           <input
//             placeholder="Search city, country..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             style={styles.input}
//           />
//           <button style={styles.btn} onClick={searchLocation}>Go</button>
//         </div>

//         {/* Current Location */}
//         <button style={styles.locBtn} onClick={getLocation}>📍 Current Location</button>

//         {/* Marker Info */}
//         {position && (
//           <div style={styles.infoCard}>
//             <h3 style={styles.infoTitle}>Marker Info</h3>
//             <p><strong>City:</strong> {city || 'Unknown'}</p>
//             <p><strong>Latitude:</strong> {position.lat.toFixed(6)}</p>
//             <p><strong>Longitude:</strong> {position.lng.toFixed(6)}</p>

//             <h4 style={styles.nearTitle}>Nearby Places</h4>
//             <ul style={styles.placeList}>
//               {nearbyPlaces.map((place, i) => (
//                 <li key={i} style={styles.placeItem}>{place}</li>
//               ))}
//             </ul>

//             <button style={styles.copyBtn} onClick={copyCoords}>Copy Coordinates</button>
//           </div>
//         )}

//         {/* Map Stats Widget */}
//         {mapInstance && (
//           <div style={styles.statsCard}>
//             <h3 style={styles.infoTitle}>Map Stats</h3>
//             <p><strong>Zoom Level:</strong> {zoomLevel}</p>
//             <p><strong>Tile Provider:</strong> {tileProvider}</p>
//             <p><strong>Markers:</strong> {position ? 1 : 0}</p>
//             {mapCenter && (
//               <p><strong>Map Center:</strong> {mapCenter.lat.toFixed(4)}, {mapCenter.lng.toFixed(4)}</p>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Map */}
//       <MapContainer
//         center={[20, 0]}
//         zoom={3}
//         style={styles.map}
//         zoomControl={false}
//         whenCreated={setMapInstance}
//       >
//         <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
//         <FixMap />
//         <MapClick setPosition={setPosition} />
//         <MapStats map={mapInstance} setMapCenter={setMapCenter} setZoomLevel={setZoomLevel} />

//         {position && (
//           <Marker position={position}>
//             <Popup>
//               <div style={styles.popup}>
//                 <strong>📍 Coordinates</strong>
//                 <p>Lat: {position.lat.toFixed(4)}</p>
//                 <p>Lng: {position.lng.toFixed(4)}</p>
//               </div>
//             </Popup>
//           </Marker>
//         )}
//       </MapContainer>

//       {/* Custom Floating Zoom Controls */}
//       <div style={styles.zoomControl}>
//         <button style={styles.zoomBtn} onClick={() => mapInstance?.zoomIn()}>+</button>
//         <button style={styles.zoomBtn} onClick={() => mapInstance?.zoomOut()}>−</button>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   root: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', fontFamily: "'DM Sans', sans-serif'", background: '#080c1a' },
//   bg1: { position: 'absolute', width: 500, height: 500, background: 'radial-gradient(circle, rgba(94,234,212,0.12), transparent)', top: '-150px', left: '-150px', filter: 'blur(120px)' },
//   bg2: { position: 'absolute', width: 500, height: 500, background: 'radial-gradient(circle, rgba(129,140,248,0.12), transparent)', bottom: '-150px', right: '-150px', filter: 'blur(120px)' },

//   /* Sidebar */
//   sidebar: { position: 'fixed', top: 20, left: 20, width: 300, padding: 20, background: 'rgba(255,255,255,0.05)', borderRadius: 20, border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(16px)', color: '#fff', zIndex: 1001, display: 'flex', flexDirection: 'column', gap: 12, boxShadow: '0 0 20px rgba(0,0,0,0.2)' },
//   sidebarTitle: { fontWeight: 800, fontSize: '1.5rem', background: 'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 10 },
//   searchBox: { display: 'flex', gap: 6 },
//   input: { flex: 1, padding: '0.6rem 0.8rem', borderRadius: 10, border: 'none', outline: 'none', background: 'rgba(255,255,255,0.08)', color: '#fff' },
//   btn: { padding: '0.6rem 1rem', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg,#5eead4,#818cf8)', cursor: 'pointer', fontWeight: 600 },
//   locBtn: { padding: '0.6rem 0.8rem', borderRadius: 10, border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', fontSize: '1rem' },

//   /* Map */
//   map: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },

//   /* Marker Popup */
//   popup: { minWidth: 120, fontSize: '0.85rem', color: '#fff' },

//   /* Info card inside sidebar */
//   infoCard: { marginTop: 16, padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' },
//   infoTitle: { fontWeight: 700, marginBottom: 8 },
//   nearTitle: { fontWeight: 600, marginTop: 8 },
//   placeList: { marginTop: 4, paddingLeft: 16 },
//   placeItem: { marginBottom: 4, cursor: 'pointer', opacity: 0.85, transition: 'all 0.2s' },
//   copyBtn: { marginTop: 8, padding: '0.5rem', width: '100%', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg,#5eead4,#818cf8)', cursor: 'pointer', fontWeight: 600 },

//   /* Map Stats */
//   statsCard: { marginTop: 16, padding: '1rem', background: 'rgba(255,255,255,0.04)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', fontSize: '0.9rem' },

//   /* Floating Zoom */
//   zoomControl: { position: 'fixed', top: 20, left: 340, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 1002 },
//   zoomBtn: { padding: '0.6rem 1rem', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg,#5eead4,#818cf8)', color: '#fff', cursor: 'pointer', fontWeight: 700, fontSize: '1.2rem' }
// };


// import { useState, useEffect } from 'react';
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   useMapEvents,
//   useMap
// } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';

// /* Fix map rendering */
// function FixMap() {
//   const map = useMap();
//   useEffect(() => {
//     setTimeout(() => map.invalidateSize(), 100);
//   }, [map]);
//   return null;
// }

// /* Click map to place marker */
// function MapClick({ setPosition }) {
//   useMapEvents({
//     click(e) {
//       setPosition(e.latlng);
//     }
//   });
//   return null;
// }

// /* Track map stats dynamically */
// function MapStats({ map, setMapCenter, setZoomLevel }) {
//   useEffect(() => {
//     if (!map) return;
//     const updateStats = () => {
//       setMapCenter(map.getCenter());
//       setZoomLevel(map.getZoom());
//     };
//     map.on('move', updateStats);
//     map.on('zoom', updateStats);
//     updateStats();
//     return () => {
//       map.off('move', updateStats);
//       map.off('zoom', updateStats);
//     };
//   }, [map, setMapCenter, setZoomLevel]);
//   return null;
// }

// export default function MapPage() {
//   const [position, setPosition] = useState(null);
//   const [search, setSearch] = useState('');
//   const [city, setCity] = useState('');
//   const [nearbyPlaces, setNearbyPlaces] = useState([]);
//   const [mapInstance, setMapInstance] = useState(null);
//   const [mapCenter, setMapCenter] = useState(null);
//   const [zoomLevel, setZoomLevel] = useState(3);

//   const tileProvider = "Carto Dark"; // can be dynamic later

//   /* Search location */
//   const searchLocation = async () => {
//     if (!search) return;
//     const res = await fetch(
//       `https://nominatim.openstreetmap.org/search?format=json&q=${search}`
//     );
//     const data = await res.json();
//     if (data.length > 0) {
//       const loc = {
//         lat: parseFloat(data[0].lat),
//         lng: parseFloat(data[0].lon)
//       };
//       setPosition(loc);
//       setCity(data[0].display_name);
//       mapInstance?.setView(loc, 14);
//     }
//   };

//   /* Get current location */
//   const getLocation = () => {
//     navigator.geolocation.getCurrentPosition((pos) => {
//       const loc = {
//         lat: pos.coords.latitude,
//         lng: pos.coords.longitude
//       };
//       setPosition(loc);
//       setCity('Current Location');
//       mapInstance?.setView(loc, 14);
//     });
//   };

//   /* Copy coordinates */
//   const copyCoords = () => {
//     if (!position) return;
//     navigator.clipboard.writeText(`${position.lat}, ${position.lng}`);
//     alert('Coordinates copied!');
//   };

//   /* Fetch nearby places (~5km radius) */
//   const fetchNearby = async (lat, lng) => {
//     try {
//       const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=14&addressdetails=1`;
//       const res = await fetch(url);
//       const data = await res.json();
//       const nearby = [];
//       if (data && data.address) {
//         if (data.address.city) nearby.push(data.address.city);
//         else if (data.address.town) nearby.push(data.address.town);
//         else if (data.address.village) nearby.push(data.address.village);
//         else if (data.address.hamlet) nearby.push(data.address.hamlet);
//       }
//       setNearbyPlaces(nearby.length > 0 ? nearby : ['No nearby places']);
//     } catch (err) {
//       setNearbyPlaces(['Error fetching nearby places']);
//     }
//   };

//   useEffect(() => {
//     if (position) fetchNearby(position.lat, position.lng);
//   }, [position]);

//   return (
//     <div style={styles.root}>
//       {/* Aurora Backgrounds */}
//       <div style={styles.bg1}></div>
//       <div style={styles.bg2}></div>

//       {/* Sidebar Dashboard */}
//       <div style={styles.sidebar}>
//         <h2 style={styles.sidebarTitle}>Aether Map</h2>

//         {/* Search */}
//         <div style={styles.searchBox}>
//           <input
//             placeholder="Search city, country..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             style={styles.input}
//           />
//           <button style={styles.btn} onClick={searchLocation}>Go</button>
//         </div>

//         {/* Current Location */}
//         <button style={styles.locBtn} onClick={getLocation}>📍 Current Location</button>

//         {/* Marker Info */}
//         {position && (
//           <div style={styles.infoCard}>
//             <h3 style={styles.infoTitle}>Marker Info</h3>
//             <p><strong>City:</strong> {city || 'Unknown'}</p>
//             <p><strong>Latitude:</strong> {position.lat.toFixed(6)}</p>
//             <p><strong>Longitude:</strong> {position.lng.toFixed(6)}</p>

//             <h4 style={styles.nearTitle}>Nearby Places</h4>
//             <ul style={styles.placeList}>
//               {nearbyPlaces.map((place, i) => (
//                 <li key={i} style={styles.placeItem}>{place}</li>
//               ))}
//             </ul>

//             <button style={styles.copyBtn} onClick={copyCoords}>Copy Coordinates</button>
//           </div>
//         )}

//         {/* Map Stats Widget */}
//         {mapInstance && (
//           <div style={styles.statsCard}>
//             <h3 style={styles.infoTitle}>Map Stats</h3>
//             <p><strong>Zoom Level:</strong> {zoomLevel}</p>
//             <p><strong>Tile Provider:</strong> {tileProvider}</p>
//             <p><strong>Markers:</strong> {position ? 1 : 0}</p>
//             {mapCenter && (
//               <p><strong>Map Center:</strong> {mapCenter.lat.toFixed(4)}, {mapCenter.lng.toFixed(4)}</p>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Map */}
//       <MapContainer
//         center={[20, 0]}
//         zoom={3}
//         style={styles.map}
//         zoomControl={false}
//         whenCreated={setMapInstance}
//       >
//         <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
//         <FixMap />
//         <MapClick setPosition={setPosition} />
//         <MapStats map={mapInstance} setMapCenter={setMapCenter} setZoomLevel={setZoomLevel} />

//         {position && (
//           <Marker position={position}>
//             <Popup>
//               <div style={styles.popup}>
//                 <strong>📍 Coordinates</strong>
//                 <p>Lat: {position.lat.toFixed(4)}</p>
//                 <p>Lng: {position.lng.toFixed(4)}</p>
//               </div>
//             </Popup>
//           </Marker>
//         )}
//       </MapContainer>

//       {/* Custom Floating Zoom Controls */}
//       <div style={styles.zoomControl}>
//         <button style={styles.zoomBtn} onClick={() => mapInstance?.zoomIn()}>+</button>
//         <button style={styles.zoomBtn} onClick={() => mapInstance?.zoomOut()}>−</button>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   root: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', fontFamily: "'DM Sans', sans-serif'", background: '#080c1a' },
//   bg1: { position: 'absolute', width: 500, height: 500, background: 'radial-gradient(circle, rgba(94,234,212,0.12), transparent)', top: '-150px', left: '-150px', filter: 'blur(120px)' },
//   bg2: { position: 'absolute', width: 500, height: 500, background: 'radial-gradient(circle, rgba(129,140,248,0.12), transparent)', bottom: '-150px', right: '-150px', filter: 'blur(120px)' },

//   /* Sidebar */
//   sidebar: { position: 'fixed', top: 20, left: 20, width: 300, padding: 20, background: 'rgba(255,255,255,0.05)', borderRadius: 20, border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(16px)', color: '#fff', zIndex: 1001, display: 'flex', flexDirection: 'column', gap: 12, boxShadow: '0 0 20px rgba(0,0,0,0.2)' },
//   sidebarTitle: { fontWeight: 800, fontSize: '1.5rem', background: 'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 10 },
//   searchBox: { display: 'flex', gap: 6 },
//   input: { flex: 1, padding: '0.6rem 0.8rem', borderRadius: 10, border: 'none', outline: 'none', background: 'rgba(255,255,255,0.08)', color: '#fff' },
//   btn: { padding: '0.6rem 1rem', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg,#5eead4,#818cf8)', cursor: 'pointer', fontWeight: 600 },
//   locBtn: { padding: '0.6rem 0.8rem', borderRadius: 10, border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', fontSize: '1rem' },

//   /* Map */
//   map: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },

//   /* Marker Popup */
//   popup: { minWidth: 120, fontSize: '0.85rem', color: '#fff' },

//   /* Info card inside sidebar */
//   infoCard: { marginTop: 16, padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' },
//   infoTitle: { fontWeight: 700, marginBottom: 8 },
//   nearTitle: { fontWeight: 600, marginTop: 8 },
//   placeList: { marginTop: 4, paddingLeft: 16 },
//   placeItem: { marginBottom: 4, cursor: 'pointer', opacity: 0.85, transition: 'all 0.2s' },
//   copyBtn: { marginTop: 8, padding: '0.5rem', width: '100%', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg,#5eead4,#818cf8)', cursor: 'pointer', fontWeight: 600 },

//   /* Map Stats */
//   statsCard: { marginTop: 16, padding: '1rem', background: 'rgba(255,255,255,0.04)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', fontSize: '0.9rem' },

//   /* Floating Zoom */
//   zoomControl: { position: 'fixed', top: 20, left: 340, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 1002 },
//   zoomBtn: { padding: '0.6rem 1rem', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg,#5eead4,#818cf8)', color: '#fff', cursor: 'pointer', fontWeight: 700, fontSize: '1.2rem' }
// };






import { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Chart } from 'chart.js/auto';
import { Bar } from 'react-chartjs-2';

/* Fix map rendering */
function FixMap() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => map.invalidateSize(), 100);
  }, [map]);
  return null;
}

/* Click map to add markers */
function MapClick({ markers, setMarkers }) {
  useMapEvents({
    click(e) {
      setMarkers([...markers, { id: Date.now(), latlng: e.latlng }]);
    }
  });
  return null;
}

/* Track map stats dynamically */
function MapStats({ map, setMapCenter, setZoomLevel }) {
  useEffect(() => {
    if (!map) return;
    const updateStats = () => {
      setMapCenter(map.getCenter());
      setZoomLevel(map.getZoom());
    };
    map.on('move', updateStats);
    map.on('zoom', updateStats);
    updateStats();
    return () => {
      map.off('move', updateStats);
      map.off('zoom', updateStats);
    };
  }, [map, setMapCenter, setZoomLevel]);
  return null;
}

export default function MapPage() {
  const [markers, setMarkers] = useState([]);
  const [search, setSearch] = useState('');
  const [mapInstance, setMapInstance] = useState(null);
  const [mapCenter, setMapCenter] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(3);
  const [tileLayer, setTileLayer] = useState('dark');

  const tileLayers = {
    dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    light: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    satellite: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  };

  /* Search location */
  const searchLocation = async () => {
    if (!search) return;
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${search}`
    );
    const data = await res.json();
    if (data.length > 0) {
      const loc = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
      setMarkers([...markers, { id: Date.now(), latlng: loc }]);
      mapInstance?.setView(loc, 14);
    }
  };

  /* Get current location */
  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      setMarkers([...markers, { id: Date.now(), latlng: loc }]);
      mapInstance?.setView(loc, 14);
    });
  };

  /* Remove marker */
  const removeMarker = (id) => {
    setMarkers(markers.filter(m => m.id !== id));
  };

  /* Marker distribution graph */
  const markerDistribution = () => {
    if (markers.length === 0) return { labels: [], datasets: [] };
    // Split markers by latitude zones (-90 to +90 in 6 zones)
    const zones = ['-90~-60','-60~-30','-30~0','0~30','30~60','60~90'];
    const counts = Array(6).fill(0);
    markers.forEach(m => {
      const lat = m.latlng.lat;
      if(lat<-60) counts[0]++;
      else if(lat<-30) counts[1]++;
      else if(lat<0) counts[2]++;
      else if(lat<30) counts[3]++;
      else if(lat<60) counts[4]++;
      else counts[5]++;
    });
    return {
      labels: zones,
      datasets: [{
        label: 'Markers per Latitude Zone',
        data: counts,
        backgroundColor: 'rgba(94,234,212,0.7)',
        borderColor: '#818cf8',
        borderWidth: 1,
      }]
    };
  };

  return (
    <div style={styles.root}>
      {/* Aurora Backgrounds */}
      <div style={styles.bg1}></div>
      <div style={styles.bg2}></div>

      {/* Sidebar Dashboard */}
      <div style={styles.sidebar}>
        <h2 style={styles.sidebarTitle}>Aether Map</h2>

        <div style={styles.searchBox}>
          <input
            placeholder="Search city, country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.input}
          />
          <button style={styles.btn} onClick={searchLocation}>Go</button>
        </div>

        <button style={styles.locBtn} onClick={getLocation}>📍 Current Location</button>

        {/* Tile Layer Switcher */}
        <div style={{marginTop:12}}>
          <h3 style={styles.infoTitle}>Tile Layer</h3>
          <div style={{display:'flex',gap:6}}>
            {Object.keys(tileLayers).map(t => (
              <button
                key={t}
                style={{
                  ...styles.btn,
                  flex:1,
                  opacity: tileLayer===t?1:0.6
                }}
                onClick={() => setTileLayer(t)}
              >{t}</button>
            ))}
          </div>
        </div>

        {/* Markers Info */}
        {markers.length > 0 && (
          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>Markers</h3>
            <ul style={styles.placeList}>
              {markers.map(m => (
                <li key={m.id} style={styles.placeItem}>
                  {m.latlng.lat.toFixed(4)}, {m.latlng.lng.toFixed(4)}
                  <button style={styles.removeBtn} onClick={() => removeMarker(m.id)}>×</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Map Stats */}
        {mapInstance && (
          <div style={styles.statsCard}>
            <h3 style={styles.infoTitle}>Map Stats</h3>
            <p><strong>Zoom Level:</strong> {zoomLevel}</p>
            <p><strong>Tile Provider:</strong> {tileLayer}</p>
            <p><strong>Markers:</strong> {markers.length}</p>
            {mapCenter && <p><strong>Map Center:</strong> {mapCenter.lat.toFixed(4)}, {mapCenter.lng.toFixed(4)}</p>}
          </div>
        )}

        {/* Marker Distribution Graph */}
        {markers.length>0 && (
          <div style={styles.statsCard}>
            <h3 style={styles.infoTitle}>Marker Distribution</h3>
            <Bar
              data={markerDistribution()}
              options={{
                responsive:true,
                plugins:{ legend:{ display:false }},
                scales:{ y:{ beginAtZero:true, ticks:{stepSize:1} } }
              }}
              height={150}
            />
          </div>
        )}
      </div>

      {/* Map */}
      <MapContainer
        center={[20, 0]}
        zoom={3}
        style={styles.map}
        zoomControl={false}
        whenCreated={setMapInstance}
      >
        <TileLayer url={tileLayers[tileLayer]} />
        <FixMap />
        <MapClick markers={markers} setMarkers={setMarkers} />
        <MapStats map={mapInstance} setMapCenter={setMapCenter} setZoomLevel={setZoomLevel} />

        {markers.map(m => (
          <Marker
            key={m.id}
            position={m.latlng}
            icon={L.divIcon({
              className: 'custom-marker',
              html: `<div style="background:#5eead4;border:2px solid #818cf8;width:18px;height:18px;border-radius:50%;box-shadow:0 0 8px rgba(94,234,212,0.8);"></div>`,
              iconSize: [18,18],
            })}
          >
            <Popup>
              <strong>📍 Coordinates</strong>
              <p>Lat: {m.latlng.lat.toFixed(4)}</p>
              <p>Lng: {m.latlng.lng.toFixed(4)}</p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Floating Zoom */}
      <div style={styles.zoomControl}>
        <button style={styles.zoomBtn} onClick={() => mapInstance?.zoomIn()}>+</button>
        <button style={styles.zoomBtn} onClick={() => mapInstance?.zoomOut()}>−</button>
      </div>
    </div>
  );
}

const styles = {
  root: { position:'fixed',top:0,left:0,width:'100vw',height:'100vh', fontFamily:"'DM Sans', sans-serif", background:'#080c1a' },
  bg1: { position:'absolute', width:500,height:500, background:'radial-gradient(circle, rgba(94,234,212,0.12), transparent)', top:'-150px',left:'-150px', filter:'blur(120px)' },
  bg2: { position:'absolute', width:500,height:500, background:'radial-gradient(circle, rgba(129,140,248,0.12), transparent)', bottom:'-150px', right:'-150px', filter:'blur(120px)' },

  sidebar: { position:'fixed', top:20,left:20,width:320,padding:20, background:'rgba(255,255,255,0.05)', borderRadius:20, border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(16px)', color:'#fff', zIndex:1001, display:'flex', flexDirection:'column', gap:12, boxShadow:'0 0 20px rgba(0,0,0,0.2)' },
  sidebarTitle: { fontWeight:800, fontSize:'1.5rem', background:'linear-gradient(135deg,#5eead4,#818cf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', marginBottom:10 },
  searchBox: { display:'flex', gap:6 },
  input: { flex:1, padding:'0.6rem 0.8rem', borderRadius:10, border:'none', outline:'none', background:'rgba(255,255,255,0.08)', color:'#fff' },
  btn: { padding:'0.6rem 1rem', borderRadius:10, border:'none', background:'linear-gradient(135deg,#5eead4,#818cf8)', cursor:'pointer', fontWeight:600 },
  locBtn: { padding:'0.6rem 0.8rem', borderRadius:10, border:'none', background:'rgba(255,255,255,0.1)', color:'#fff', cursor:'pointer', fontSize:'1rem' },

  map: { position:'absolute', top:0,left:0,width:'100%',height:'100%' },

  infoCard: { marginTop:16,padding:'1rem', background:'rgba(255,255,255,0.05)', borderRadius:16, border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)' },
  infoTitle: { fontWeight:700, marginBottom:8 },
  placeList: { marginTop:4, paddingLeft:16 },
  placeItem: { marginBottom:4, cursor:'pointer', display:'flex', justifyContent:'space-between', alignItems:'center', opacity:0.85, transition:'all 0.2s' },
  removeBtn: { marginLeft:8, background:'rgba(255,80,80,0.8)', border:'none', borderRadius:6, color:'#fff', cursor:'pointer', padding:'0 6px' },

  statsCard: { marginTop:16, padding:'1rem', background:'rgba(255,255,255,0.04)', borderRadius:16, border:'1px solid rgba(255,255,255,0.08)', backdropFilter:'blur(12px)', fontSize:'0.9rem' },

  zoomControl: { position:'fixed', top:20, left:360, display:'flex', flexDirection:'column', gap:8, zIndex:1002 },
  zoomBtn: { padding:'0.6rem 1rem', borderRadius:10, border:'none', background:'linear-gradient(135deg,#5eead4,#818cf8)', color:'#fff', cursor:'pointer', fontWeight:700, fontSize:'1.2rem' }
};