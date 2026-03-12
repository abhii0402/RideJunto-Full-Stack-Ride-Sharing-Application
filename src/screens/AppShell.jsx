import { useState } from "react";
import { COLORS } from "../constants";
import { useBreakpoint } from "../hooks/useBreakpoint";
import HomeTab from "./HomeTab";
import FindTab from "./FindTab";
import OfferTab from "./OfferTab";
import ActivityTab from "./ActivityTab";
import ProfileTab from "./ProfileTab";
import ActiveRide from "./ActiveRide";

const TABS = [
  { id: "home",     label: "Home",      icon: "🏠" },
  { id: "find",     label: "Find Ride", icon: "🔍" },
  { id: "offer",    label: "Offer Ride",icon: "🛵" },
  { id: "activity", label: "Activity",  icon: "📋" },
  { id: "profile",  label: "Profile",   icon: "👤" },
];

export default function AppShell({ user, onLogout, onAdmin }) {
  const [tab, setTab] = useState("home");
  const [activeRide, setActiveRide] = useState(null);
  const [postedRides, setPostedRides] = useState([]);
  const { isMobile } = useBreakpoint();
  const safeTop = "var(--safe-top)";
  const safeBottom = "var(--safe-bottom)";

  const handleOfferDone = (newRide) => {
    if (newRide) setPostedRides(prev => [newRide, ...prev]);
    setTab("home");
  };

  const content = activeRide ? (
    <ActiveRide ride={activeRide} onEnd={() => setActiveRide(null)} isMobile={isMobile} />
  ) : (
    <>
      {tab === "home"     && <HomeTab onBook={setActiveRide} onNav={setTab} rides={postedRides} user={user} />}
      {tab === "find"     && <FindTab onBook={setActiveRide} rides={postedRides} />}
      {tab === "offer"    && <OfferTab onDone={handleOfferDone} user={user} />}
      {tab === "activity" && <ActivityTab />}
      {tab === "profile"  && <ProfileTab user={user} onLogout={onLogout} />}
    </>
  );

  if (!isMobile) return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", flexDirection: "column" }}>
      <nav style={{ background: COLORS.navy, padding: "0 48px", height: 66, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, flexShrink: 0, boxShadow: "0 2px 20px rgba(0,0,0,0.2)" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: "#fff" }}>
          ride<span style={{ color: COLORS.green }}>junto</span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => { setTab(t.id); setActiveRide(null); }} style={{
              padding: "8px 18px", borderRadius: 10, border: "none", cursor: "pointer",
              background: tab === t.id && !activeRide ? COLORS.green + "25" : "transparent",
              color: tab === t.id && !activeRide ? COLORS.green : "rgba(255,255,255,0.6)",
              fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.15s", display: "flex", alignItems: "center", gap: 7,
            }}
              onMouseEnter={e => { if (!(tab === t.id && !activeRide)) e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { if (!(tab === t.id && !activeRide)) e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
            >
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ background: COLORS.green + "22", borderRadius: 20, padding: "5px 14px", color: COLORS.green, fontSize: 13, fontWeight: 600 }}>🎓 Verified</div>
          <button onClick={onAdmin} style={{ background: "#6D28D922", border: "1px solid #6D28D944", color: "#6D28D9", borderRadius: 20, padding: "5px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>⚙️ Admin</button>
          <div style={{ position: "relative", cursor: "pointer" }}>
            <span style={{ fontSize: 22 }}>🔔</span>
            <div style={{ position: "absolute", top: -1, right: -1, width: 9, height: 9, borderRadius: "50%", background: COLORS.orange, border: "2px solid " + COLORS.navy }} />
          </div>
          <div style={{ width: 1, height: 24, background: "rgba(255,255,255,0.15)" }} />
          <div onClick={() => setTab("profile")} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff" }}>
              {user?.initials || "?"}
            </div>
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, fontWeight: 500 }}>
              {user?.name?.split(" ")[0] || "Account"}
            </span>
          </div>
        </div>
      </nav>
      <div style={{ flex: 1, maxWidth: 1300, width: "100%", margin: "0 auto", padding: "40px 48px", boxSizing: "border-box" }}>
        {content}
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", flexDirection: "column", maxWidth: 480, margin: "0 auto", boxShadow: "0 0 60px rgba(0,0,0,0.12)" }}>
      <div style={{ background: COLORS.navy, padding: `calc(14px + ${safeTop}) 20px 14px`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: "#fff" }}>
          ride<span style={{ color: COLORS.green }}>junto</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button style={{ background: COLORS.green + "22", border: "none", borderRadius: 20, padding: "5px 12px", color: COLORS.green, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>🎓 Verified</button>
          <button onClick={onAdmin} style={{ background: "#6D28D922", border: "none", borderRadius: 20, padding: "5px 10px", color: "#6D28D9", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>⚙️</button>
          <div onClick={() => setTab("profile")} style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#fff", cursor: "pointer" }}>
            {user?.initials || "?"}
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 72 }}>{content}</div>
      {!activeRide && (
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "#fff", borderTop: `1.5px solid ${COLORS.border}`, display: "flex", zIndex: 50, paddingBottom: safeBottom, boxSizing: "border-box" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, padding: "9px 2px 7px", background: "transparent", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer" }}>
              <span style={{ fontSize: 19, filter: tab === t.id ? "none" : "grayscale(0.6) opacity(0.45)" }}>{t.icon}</span>
              <span style={{ fontSize: 9.5, fontWeight: tab === t.id ? 700 : 400, color: tab === t.id ? COLORS.green : COLORS.muted }}>{t.label.split(" ")[0]}</span>
              {tab === t.id && <div style={{ width: 4, height: 4, borderRadius: "50%", background: COLORS.green }} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
