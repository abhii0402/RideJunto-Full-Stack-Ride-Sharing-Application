import { useState } from "react";
import { COLORS } from "../constants";
import { useBreakpoint } from "../hooks/useBreakpoint";
import Btn from "../components/Btn";
import RideCard from "../components/RideCard";
import LocationInput from "../components/LocationInput";

export default function HomeTab({ onBook, onNav, rides = [], user }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const { isMobile } = useBreakpoint();
  const firstName = user?.name?.split(" ")[0] || "there";

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const emptyState = (
    <div style={{ textAlign: "center", padding: "40px 20px", background: COLORS.card, borderRadius: 20, border: `1.5px dashed ${COLORS.border}` }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>🛵</div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: COLORS.navy, marginBottom: 8 }}>No rides yet</div>
      <div style={{ fontSize: 14, color: COLORS.muted, marginBottom: 20 }}>Be the first to offer a ride on your campus!</div>
      <Btn onClick={() => onNav("offer")} small>Offer a Ride →</Btn>
    </div>
  );

  const searchPanel = (
    <div style={{ background: COLORS.card, borderRadius: 20, padding: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.06)", marginBottom: isMobile ? 20 : 0 }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: COLORS.navy, marginBottom: 14 }}>🔎 Where are you going?</div>
      <LocationInput placeholder="From — your location" value={from} onChange={setFrom} icon="🟢" showDetect={true} />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{ flex: 1, height: 1, background: COLORS.border }} />
        <button onClick={() => { const t = from; setFrom(to); setTo(t); }} style={{ width: 30, height: 30, borderRadius: "50%", background: COLORS.bg, border: `1.5px solid ${COLORS.border}`, fontSize: 14, cursor: "pointer" }}>⇅</button>
        <div style={{ flex: 1, height: 1, background: COLORS.border }} />
      </div>
      <LocationInput placeholder="To — destination" value={to} onChange={setTo} icon="📍" />
      <Btn onClick={() => onNav("find")} style={{ width: "100%", borderRadius: 12, marginTop: 4 }}>Search Rides →</Btn>
    </div>
  );

  const quickActions = (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
      <div onClick={() => onNav("find")} style={{ background: COLORS.navy, borderRadius: 18, padding: "20px 16px", cursor: "pointer", transition: "transform 0.15s" }}
        onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
        onMouseLeave={e => e.currentTarget.style.transform = "none"}>
        <div style={{ fontSize: 30, marginBottom: 10 }}>🔍</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>Find a Ride</div>
        <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>Browse available seats</div>
      </div>
      <div onClick={() => onNav("offer")} style={{ background: COLORS.green, borderRadius: 18, padding: "20px 16px", cursor: "pointer", transition: "transform 0.15s" }}
        onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
        onMouseLeave={e => e.currentTarget.style.transform = "none"}>
        <div style={{ fontSize: 30, marginBottom: 10 }}>🛵</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>Offer a Ride</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>Share your route & earn</div>
      </div>
    </div>
  );

  const ridesList = (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: isMobile ? 17 : 20, color: COLORS.navy }}>
          🛵 Available Rides {rides.length > 0 && <span style={{ fontSize: 13, color: COLORS.green, fontWeight: 600 }}>({rides.length})</span>}
        </div>
        {rides.length > 0 && <span onClick={() => onNav("find")} style={{ fontSize: 13, color: COLORS.green, fontWeight: 600, cursor: "pointer" }}>View all →</span>}
      </div>
      {rides.length === 0 ? emptyState : (
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
          {rides.slice(0, isMobile ? 3 : 6).map(ride => (
            <RideCard key={ride.id} ride={ride} onBook={onBook} />
          ))}
        </div>
      )}
    </div>
  );

  const sosBanner = (
    <div style={{ background: COLORS.orange + "12", border: `1px solid ${COLORS.orange}33`, borderRadius: 16, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
      <span style={{ fontSize: 26 }}>🆘</span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy }}>Emergency SOS Active</div>
        <div style={{ fontSize: 13, color: COLORS.muted }}>Hold the SOS button for 3s during any ride to alert campus security.</div>
      </div>
    </div>
  );

  if (!isMobile) return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: COLORS.navy }}>{greeting}, {firstName} 👋</div>
        <div style={{ fontSize: 15, color: COLORS.muted, marginTop: 6 }}>Where are you heading today?</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 32, alignItems: "start" }}>
        <div>
          {searchPanel}
          <div style={{ marginTop: 20 }}>{quickActions}</div>
          {sosBanner}
        </div>
        <div>{ridesList}</div>
      </div>
    </div>
  );

  return (
    <div style={{ padding: "20px 20px 0" }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 22, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: COLORS.navy }}>{greeting}, {firstName} 👋</div>
        <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 4 }}>Where are you heading today?</div>
      </div>
      {searchPanel}
      {quickActions}
      {ridesList}
      <div style={{ marginTop: 20 }}>{sosBanner}</div>
    </div>
  );
}
