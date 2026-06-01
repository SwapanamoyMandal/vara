import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import L from "leaflet";
import "leaflet-routing-machine";
import { useAppContext } from "../context/AppContext";
import BookOption from "./BookOption";

// ✅ Pickup ke liye Green Icon
const greenIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35],
  shadowUrl: "", // ❌ Empty string = no shadow
});

// ✅ Drop ke liye Red Icon
const redIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35],
  shadowUrl: "", // ❌ Empty string = no shadow
});

// ❌ Default marker icons ko completely disable karo
L.Marker.prototype.options.icon = L.divIcon({
  className: "" // empty class => koi default icon nahi
});

// ✅ Routing Component (Pickup → Drop)
const Routing = ({ pickup, drop }) => {
  const [control, setControl] = useState(null);
  const { setTime, setKm } = useAppContext();
  const map = useMapEvents({}); // Map ka reference

  useEffect(() => {
    if (!map || !pickup || !drop) return;

    // Pehle ka route remove karo (agar hai)
    if (control) {
      map.removeControl(control);
    }

    // Naya route add karo
    const newControl = L.Routing.control({
      waypoints: [L.latLng(pickup.lat, pickup.lng), L.latLng(drop.lat, drop.lng)],
      routeWhileDragging: true,
      showAlternatives: false,
      addWaypoints: false,
    }).addTo(map);

    // ✅ Distance & Time calculate karke context me save karo
    newControl.on("routesfound", function (e) {
      const route = e.routes[0];
      const summary = route.summary;
      setKm((summary.totalDistance / 1000).toFixed(2)); // km me
      setTime((summary.totalTime / 60).toFixed(0)); // minutes me
    });

    setControl(newControl);

    return () => {
      if (map && newControl) {
        map.removeControl(newControl);
      }
    };
  }, [map, pickup, drop]);

  return null;
};

// ✅ Drop Location Picker (User jab map pe click kare to Drop set ho)
const LocationPicker = ({ setDrop }) => {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setDrop({ lat, lng }); // Drop location update
    },
  });
  return null;
};

// ✅ Main Map Component
export default function OSMMap() {
  const { pickup, drop, setDrop} = useAppContext();



  return (
    <div className="relative w-full h-screen">
      {/* Map Container */}
      <MapContainer
        center={pickup ? [pickup.lat, pickup.lng] : [22.5726, 88.3639]} // Agar pickup hai to us par center, warna Kolkata
        zoom={17}
        style={{ height: "100%", width: "100%" }}
        className="z-0"
      >
        {/* OpenStreetMap Tiles */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {/* Drop Location Picker (Map click) */}
        <LocationPicker setDrop={setDrop} />

        {/* ✅ Pickup marker (Green, always visible if pickup exists) */}
        {pickup && (
          <Marker position={[pickup.lat, pickup.lng]} icon={greenIcon}>
          </Marker>
        )}

        {/* ✅ Drop marker (Red, only after user clicks) */}
        {drop && (
          <Marker position={[drop.lat, drop.lng]} icon={redIcon}>
          </Marker>
        )}

        {/* ✅ Routing (only if both pickup & drop exist) */}
        {pickup && drop && <Routing pickup={pickup} drop={drop} />}
      </MapContainer>

      {/* ✅ Floating Book Option (Map ke upar float karega) */}
      <div className="absolute w-72 left-10 bottom-10 z-10">
        <BookOption />
      </div>
    </div>
  );
}
