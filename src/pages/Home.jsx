import { useState } from "react";
import MapView from "../components/MapView";
import SearchBar from "../components/SearchBar";
import RouteDisplay from "../components/RouteDisplay";

function Home() {
  const [destination, setDestination] = useState("");
  const [routePath, setRoutePath] = useState([]);

  // 🔥 DEBUG
  console.log("Destination in Home:", destination);

  return (
    <div className="home-container">

      {/* Sidebar */}
      <div className="sidebar">

        <div className="sidebar-header">
          <h2>📍 Campus Navigator</h2>
        </div>

        <div className="section-title">Popular Places</div>

        <div className="location-card" onClick={() => setDestination("ignite")}>
          Ignite
        </div>

        <div className="location-card" onClick={() => setDestination("interview room")}>
          Interview Room
        </div>

        <div className="location-card" onClick={() => setDestination("open air theatre")}>
          Open Air Theatre
        </div>

        <div className="location-card" onClick={() => setDestination("it centre")}>
          IT Centre
        </div>

        <div className="section-title" style={{ marginTop: "55px" }}>
          Quick Access
        </div>

        <div className="location-card" onClick={() => setDestination("main block")}>
          🏫 Main Block
        </div>

        <div className="location-card" onClick={() => setDestination("cloud lab")}>
          🧪 Cloud Lab
        </div>

        {/* Route Display */}
        <RouteDisplay path={routePath} />

      </div>

      {/* Search */}
      <div className="search-container">
        <SearchBar setDestination={setDestination} />
      </div>

      {/* Map */}
      <MapView
        destinationName={destination}
        setRoutePath={setRoutePath}
      />

    </div>
  );
}

export default Home;