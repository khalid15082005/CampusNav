import { useState, useRef } from "react";
import coordinates from "../data/coordinates"; 

function SearchBar({ setDestination }) {
  const [expanded, setExpanded] = useState(false);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [userLat, setUserLat] = useState(null);
  const [userLng, setUserLng] = useState(null); 

  const fromRef = useRef(null);
  const toRef = useRef(null);

  // 📍 Get Current Location (Name + GPS)
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setFrom("My Location");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        setUserLat(position.coords.latitude);
        setUserLng(position.coords.longitude);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`
          );

          const data = await res.json();

          const locationName =
            data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            "My Location";

          setFrom(locationName);
        } catch {
          setFrom("My Location");
        }
      },
      () => {
        setFrom("My Location");
      }
    );
  }; 

  // Expand UI
  const handleExpand = () => {
    setExpanded(true);

    setTimeout(() => {
      fromRef.current?.focus();
      getCurrentLocation();
    }, 100);
  };

  // Move to destination input
  const handleFromEnter = (e) => {
    if (e.key === "Enter") {
      toRef.current?.focus();
    }
  };

  // Press Enter to route
  const handleToEnter = (e) => {
    if (e.key === "Enter") {
      handleRoute();
    }
  };

  // 🔥 MAIN ROUTE FUNCTION (Frontend + Backend)
  const handleRoute = async () => {
    if (!to) return;

    const formatted = to.toLowerCase().trim();

    console.log("Searching for:", formatted);

    // ✅ Send to MapView (frontend routing)
    if (typeof setDestination === "function") {
      setDestination(formatted);
    } else {
      console.error("setDestination not passed!");
    }

    // 🔥 Send to backend (save navigation with REAL GPS)
    try {
      const destCoord = Object.values(coordinates).find(([lat, lng]) =>
        Object.keys(coordinates).some(k => k.toLowerCase().includes(formatted))
      ) || [11.401, 77.801]; // fallback

      await fetch("http://localhost:5000/api/navigation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentLocation: {
            name: from || "My Location",
            lat: userLat || 11.400,
            lng: userLng || 77.800,
          },
          destination: {
            name: formatted,
            lat: destCoord[0],
            lng: destCoord[1],
          },
        }),
      });

      console.log("Navigation saved with REAL GPS ✅", {lat: userLat, lng: userLng});
    } catch (err) {
      console.error("Error saving navigation ❌", err);
    } 
  };

  // Reset
  const handleBack = () => {
    setExpanded(false);
    setFrom("");
    setTo("");
  };

  return (
    <div className="search-box">

      {!expanded ? (
        <input
          className="search-input"
          type="text"
          placeholder="Search buildings..."
          onFocus={handleExpand}
        />
      ) : (
        <div className="route-box">

          {/* Header */}
          <div className="route-header">
            <button className="back-btn" onClick={handleBack}>
              ←
            </button>
            <span className="route-title">Route Planner</span>
          </div>

          {/* FROM */}
          <input
            ref={fromRef}
            className="route-input"
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            onKeyDown={handleFromEnter}
          />

          {/* TO */}
          <input
            ref={toRef}
            className="route-input"
            type="text"
            placeholder="🎯 Enter destination (e.g. Main Block)"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            onKeyDown={handleToEnter}
          />

          {/* BUTTON */}
          <button className="route-btn" onClick={handleRoute}>
            Show Route
          </button>

        </div>
      )}

    </div>
  );
}

export default SearchBar;