import { useState } from "react";
import Landing from "./screens/Landing";
import Auth from "./screens/Auth";
import AppShell from "./screens/AppShell";
import AdminDashboard from "./screens/AdminDashboard";
import { COLORS } from "./constants";

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setScreen("app");
  };

  const handleLogout = () => {
    setUser(null);
    setScreen("landing");
  };

  return (
    <>
      {screen === "landing"  && <Landing onEnter={() => setScreen("auth")} onAdmin={() => setScreen("admin")} />}
      {screen === "auth"     && <Auth onLogin={handleLogin} onAdmin={() => setScreen("admin")} />}
      {screen === "app"      && <AppShell user={user} onLogout={handleLogout} onAdmin={() => setScreen("admin")} />}
      {screen === "admin"    && <AdminDashboard onBack={() => setScreen(user ? "app" : "landing")} />}
    </>
  );
}
