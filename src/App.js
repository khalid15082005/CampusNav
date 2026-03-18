import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Tour from "./pages/Tour";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/map" element={<Home />} />
        <Route path="/tour" element={<Tour />} />
      </Routes>
    </Router>
  );
}

export default App;