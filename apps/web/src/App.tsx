import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ChatApp } from "./pages/ChatApp";
import { SettingsPage } from "./pages/SettingsPage";

function AuthLayout() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ocean-950">
        <div className="animate-fade-in flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-lagoon-400 border-t-transparent shadow-glow" />
          <p className="text-sm text-mist-400">Loading…</p>
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<AuthLayout />}>
        <Route path="/app" element={<ChatApp />} />
        <Route path="/app/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
