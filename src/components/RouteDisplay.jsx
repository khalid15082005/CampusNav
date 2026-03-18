function RouteDisplay({ path = [] }) {
  // No route selected
  if (!path || path.length === 0) {
    return (
      <div className="route-display empty">
        <p>🚫 No route selected</p>
      </div>
    );
  }

  return (
    <div className="route-display">

      <h3>🛣️ Route Details</h3>

      {/* Summary */}
      <div className="route-summary">
        <p><strong>Start:</strong> {path[0]}</p>
        <p><strong>Destination:</strong> {path[path.length - 1]}</p>
        <p><strong>Stops:</strong> {path.length - 2}</p>
      </div>

      {/* Steps */}
      <div className="route-steps">
        {path.map((place, index) => (
          <div key={index} className="step">

            {index === 0 && <span className="icon">📍</span>}
            {index === path.length - 1 && <span className="icon">🎯</span>}
            {index !== 0 && index !== path.length - 1 && (
              <span className="icon">➡️</span>
            )}

            <span className="step-text">{place}</span>

          </div>
        ))}
      </div>

    </div>
  );
}

export default RouteDisplay;