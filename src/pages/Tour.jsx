import { useNavigate } from "react-router-dom";

function Tour() {
  const navigate = useNavigate();

  return (
    <div style={{ height: "100vh", position: "relative" }}>

      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate("/")}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          zIndex: 1000,
          padding: "10px 16px",
          borderRadius: "8px",
          border: "none",
        //   background: "#4a90e2",
          color: "white",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          background: "rgba(0,0,0,0.6)",
backdropFilter: "blur(8px)",
border: "1px solid rgba(255,255,255,0.2)",
          
        }}
      >
        ← Back to Home
      </button>

      {/* 🌐 Campus Tour */}
      <iframe
        src="https://sececampustour.com/"
        title="Campus Tour"
        width="100%"
        height="100%"
        style={{ border: "none" }}
      />

    </div>
  );
}

export default Tour;