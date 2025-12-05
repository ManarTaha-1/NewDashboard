import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import Predictions from "./pages/PredictionDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/PredictionDashboard" element={<Predictions />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
