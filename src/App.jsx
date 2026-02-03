import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import StudentProfile from "./pages/StudentProfile";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import AppBarHeader from "./components/AppBarHeader";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import { useMediaQuery } from "@mui/material";

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleMenuClick = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public route */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <>
                  <AppBarHeader onMenuClick={handleMenuClick} />
                  <div style={{ display: "flex" }}>
                    <Sidebar
                      mobileOpen={mobileOpen}
                      setMobileOpen={setMobileOpen}
                    />
                    <main style={{ flexGrow: 1, padding: "80px 20px 20px" }}>
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/students" element={<Students />} />
                        <Route
                          path="/students/:id"
                          element={<StudentProfile />}
                        />
                        <Route path="/reports" element={<Reports />} />
                      </Routes>
                    </main>
                  </div>
                </>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;