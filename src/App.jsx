import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";

import Login from "./context/Login";
import Register from "./context/Register";
import Dashboard from "./context/Dashboard";
import DoctorProfile from "./context/DoctorProfile";
import { auth } from "./firebase";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);

      if (user) {
        localStorage.setItem("token", user.uid);
      } else {
        localStorage.removeItem("token");
      }

      setLoading(false);
    });

    return () => unsub();
  }, []);

  if (loading) return null;

  return (
    <Router>
      <Routes>

        <Route
          path="/"
          element={
            authUser
              ? <Navigate to="/dashboard" replace />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/login"
          element={
            authUser
              ? <Navigate to="/dashboard" replace />
              : <Login />
          }
        />

        <Route
          path="/register"
          element={
            authUser
              ? <Navigate to="/dashboard" replace />
              : <Register />
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* NEW — Doctor Profile page */}
        <Route
          path="/doctor-profile"
          element={
            <ProtectedRoute>
              <DoctorProfile />
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}
