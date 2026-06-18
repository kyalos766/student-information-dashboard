import { Suspense, lazy, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { Routes, Route, Outlet } from "react-router-dom";
import Sidebar from "./components/sidebar";
import AppBarHeader from "./components/AppBarHeader";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthProvider";
import { useTheme } from "@mui/material/styles";
import { useMediaQuery } from "@mui/material";

const Login = lazy(() => import("./pages/login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Students = lazy(() => import("./pages/Students"));
const StudentProfile = lazy(() => import("./pages/StudentProfile"));
const Teachers = lazy(() => import("./pages/Teachers"));
const Classes = lazy(() => import("./pages/Classes"));
const Fees = lazy(() => import("./pages/Fees"));
const Exams = lazy(() => import("./pages/Exams"));
const Reports = lazy(() => import("./pages/Reports"));

function PageFallback() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 320, gap: 2 }}>
      <CircularProgress />
      <Typography color="text.secondary">Loading school module...</Typography>
    </Box>
  );
}

function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleMenuClick = () => {
    setMobileOpen((open) => !open);
  };

  return (
    <>
      <AppBarHeader onMenuClick={handleMenuClick} />
      <div style={{ display: "flex" }}>
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <main
          style={{
            flexGrow: 1,
            padding: isMobile ? "72px 12px 24px" : "80px 24px 24px",
            minHeight: "100vh",
            backgroundColor: "#f4f7fb",
          }}
        >
          <Outlet />
        </main>
      </div>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Suspense fallback={<PageFallback />}><Dashboard /></Suspense>} />
          <Route path="/students" element={<Suspense fallback={<PageFallback />}><Students /></Suspense>} />
          <Route path="/students/:id" element={<Suspense fallback={<PageFallback />}><StudentProfile /></Suspense>} />
          <Route path="/teachers" element={<Suspense fallback={<PageFallback />}><Teachers /></Suspense>} />
          <Route path="/classes" element={<Suspense fallback={<PageFallback />}><Classes /></Suspense>} />
          <Route path="/fees" element={<Suspense fallback={<PageFallback />}><Fees /></Suspense>} />
          <Route path="/exams" element={<Suspense fallback={<PageFallback />}><Exams /></Suspense>} />
          <Route path="/reports" element={<Suspense fallback={<PageFallback />}><Reports /></Suspense>} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
