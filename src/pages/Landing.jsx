import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">

      {/* Navbar */}
      <nav className="nav">
        <h2 className="logo">🎓 Campus Navigator</h2>
        <button className="nav-btn" onClick={() => navigate("/map")}>
          Open Map
        </button>
      </nav>

      {/* Hero */}
      <div className="hero">

        <h1>
          Smart Navigation <br /> Inside Your Campus
        </h1>

        <p>
          Discover buildings, explore facilities, and find the shortest
          routes instantly with an intelligent campus navigation system.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate("/map")}>
            🚀 Get Started
          </button>

          <button className="btn-secondary" onClick={() => navigate("/tour")}>
  🌐 Explore Campus (360°)
</button>
        </div>

      </div>

      {/* Features */}
      <div className="features">

        <div className="card">
          <div className="icon">📍</div>
          <h3>Live Tracking</h3>
          <p>Detect your current position instantly inside campus.</p>
        </div>

        <div className="card">
          <div className="icon">🔍</div>
          <h3>Smart Search</h3>
          <p>Quickly find buildings, labs, and facilities.</p>
        </div>

        <div className="card">
          <div className="icon">🛣️</div>
          <h3>Shortest Path</h3>
          <p>Optimized routing using Dijkstra algorithm.</p>
        </div>

      </div>

      {/* Footer */}
      <div className="footer">
        © 2026 Campus Navigator
      </div>

    </div>
  );
}

export default Landing;