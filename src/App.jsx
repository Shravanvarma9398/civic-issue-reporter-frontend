
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import OfficialDashboard from "./pages/OfficialDashboard";
import DemoOfficialLogin from "./pages/DemoOfficialLogin";
import DemoOfficialDashboard from "./pages/DemoOfficialDashboard";
import ReportIssue from "./pages/ReportIssue";
import MyComplaints from "./pages/MyComplaints";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />

        {/* Actual portals */}
        <Route path="/login" element={<Login />} />
        <Route path="/official-login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/official-dashboard"
          element={<OfficialDashboard />}
        />

        {/* Demo portal */}
        <Route
          path="/demo-official-login"
          element={<DemoOfficialLogin />}
        />
        <Route
          path="/demo-official-dashboard"
          element={<DemoOfficialDashboard />}
        />

        {/* Citizen complaint pages */}
        <Route path="/report-issue" element={<ReportIssue />} />
        <Route path="/my-complaints" element={<MyComplaints />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
