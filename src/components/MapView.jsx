import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import { useEffect, useState } from "react"; 
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import campusGraph from "../data/campusGraph";
import coordinates from "../data/coordinates";
import pathCoordinates from "../data/pathCoordinates"; // ✅ NEW
import dijkstra from "../utils/dijkstra";

// Fix marker icon
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;

// 🔥 STEP + DISTANCE FUNCTION
const calculateRouteDetails = (path, graph) => {
  let total = 0;
  const steps = [];

  for (let i = 0; i < path.length - 1; i++) {
    const from = path[i];
    const to = path[i + 1];

    const edge = graph[from].find((n) => n.node === to);

    if (edge) {
      total += edge.distance;

      steps.push({
        from,
        to,
        distance: edge.distance,
      });
    }
  }

  return { total, steps };
};

// 🔥 NEW: REAL PATH BUILDER (Google-like)
const buildRealPath = (path) => {
  let fullPath = [];

  for (let i = 0; i < path.length - 1; i++) {
    const from = path[i];
    const to = path[i + 1];

    const key = `${from}-${to}`;
    const reverseKey = `${to}-${from}`;

    if (pathCoordinates[key]) {
      fullPath = [...fullPath, ...pathCoordinates[key]];
    } else if (pathCoordinates[reverseKey]) {
      fullPath = [...fullPath, ...pathCoordinates[reverseKey].reverse()];
    } else {
      // fallback (your original straight line)
      fullPath.push(coordinates[from]);
      fullPath.push(coordinates[to]);
    }
  }

  return fullPath;
};

function MapView({ destinationName, setRoutePath }) {
  const [userPosition, setUserPosition] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [routeInfo, setRouteInfo] = useState(null);

  // 🔥 SAVE NAVIGATION FUNCTION
  const saveNavigation = async (startName, destName, gpsPosition) => {
    try {
      // Get dest coords from data
      const destCoord = coordinates[destName] || [0, 0];

      await fetch("http://localhost:5000/api/navigation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentLocation: {
            name: startName,
            lat: gpsPosition[0],
            lng: gpsPosition[1],
          },
          destination: {
            name: destName,
            lat: destCoord[0],
            lng: destCoord[1],
          },
        }),
      });
      console.log("MapView saved navigation ✅", { start: startName, dest: destName });
    } catch (err) {
      console.error("MapView save error:", err);
    }
  }; 

  // 📍 Get user location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setUserPosition([pos.coords.latitude, pos.coords.longitude]);
    });
  }, []);

  // 🔍 Find nearest node
  const findNearestNode = () => {
    let minDist = Infinity;
    let nearest = null;

    for (let place in coordinates) {
      const [lat, lng] = coordinates[place];

      const dist =
        Math.pow(lat - userPosition[0], 2) +
        Math.pow(lng - userPosition[1], 2);

      if (dist < minDist) {
        minDist = dist;
        nearest = place;
      }
    }

    return nearest;
  };

// 🔥 SEARCH ROUTING + SAVE
  useEffect(() => {
    if (!destinationName || !userPosition) return;

    const matched = Object.keys(coordinates).find((k) =>
      k.toLowerCase().includes(destinationName)
    );

    if (!matched) {
      alert("Location not found");
      return;
    }

    const start = findNearestNode();
    const path = dijkstra(campusGraph, start, matched);

    // ✅ CHANGED HERE (real path)
    const polyline = buildRealPath(path);
    setRouteCoords(polyline);

    // route details
    const { total, steps } = calculateRouteDetails(path, campusGraph);

    const newRouteInfo = {
      start,
      end: matched,
      distance: total,
      steps,
      path,
    };
    setRouteInfo(newRouteInfo);

    if (typeof setRoutePath === "function") {
      setRoutePath(path);
    }

    // 🔥 SAVE TO BACKEND with real GPS
    saveNavigation(start, matched, userPosition);

  }, [destinationName, userPosition]); 

  if (!userPosition) {
    return <h2 style={{ padding: "20px" }}>📍 Getting your location...</h2>;
  }

  return (
    <div style={{ position: "relative" }}>
      <MapContainer center={userPosition} zoom={16} className="map-container">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* 🧍 User */}
        <Marker position={userPosition}>
          <Popup>You are here</Popup>
        </Marker>

        {/* 🏫 Nodes */}
        {Object.keys(coordinates).map((place) => (
          <Marker
            key={place}
            position={coordinates[place]}
            eventHandlers={{
              click: async () => {
                const start = findNearestNode();
                const path = dijkstra(campusGraph, start, place);

                // ✅ CHANGED HERE ALSO
                const polyline = buildRealPath(path);
                setRouteCoords(polyline);

                const { total, steps } = calculateRouteDetails(path, campusGraph);

                const newRouteInfo = {
                  start,
                  end: place,
                  distance: total,
                  steps,
                  path,
                };
                setRouteInfo(newRouteInfo);

                if (typeof setRoutePath === "function") {
                  setRoutePath(path);
                }

                // 🔥 SAVE TO BACKEND with real GPS
                await saveNavigation(start, place, userPosition);
              },
            }} 
          >
            <Popup>{place}</Popup>
          </Marker>
        ))}

        {/* 🛣️ ROUTE */}
        {routeCoords.length > 0 && (
          <Polyline
            positions={routeCoords}
            pathOptions={{
              color: "#ff3b3b",
              weight: 6,
              lineCap: "round",
            }}
          />
        )}
      </MapContainer>

      {/* 🔥 ROUTE SUMMARY */}
      {routeInfo && (
        <div className="route-popup">

          <h3>🧭 Route Summary</h3>

          <p><strong>From:</strong> {routeInfo.start}</p>
          <p><strong>To:</strong> {routeInfo.end}</p>
          <p><strong>Distance:</strong> {routeInfo.distance} meters</p>

          <div className="popup-steps">

            {routeInfo.steps.map((step, i) => (
              <div key={i} className="step-row">

                <span>
                  {i === 0 ? "📍" : "➡️"} {step.from} → {step.to}
                </span>

                <span className="step-distance">
                  {step.distance} m
                </span>

              </div>
            ))}

            <div className="final-step">
              🎯 {routeInfo.end}
            </div>

          </div>

          <button onClick={() => setRouteInfo(null)}>Close</button>

        </div>
      )}
    </div>
  );
}

export default MapView;