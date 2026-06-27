import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Predict from "../pages/Predict";
import History from "../pages/History";
import Dashboard from "../pages/Dashboard";
import ForgotPassword from "../pages/ForgotPassword";

function AppRoutes() {
  return (
    <Routes>
      {/* HOME PAGE */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/predict" element={<Predict />} />

      <Route path="/history" element={<History />} />

      <Route path="/forgot-password" element={<ForgotPassword />} />

    </Routes>
  );
}

export default AppRoutes;