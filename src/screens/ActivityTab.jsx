import { COLORS } from "../constants";
import { useBreakpoint } from "../hooks/useBreakpoint";

export default function ActivityTab() {
  const { isMobile } = useBreakpoint();

  const stats = (
    <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(3,1fr)" : "repeat(6,1fr)", gap: 12, marginBottom: 32 }}>
      {[["0","Rides Taken","🛵"], ["0","Rides Offered","🤝"], ["₹0","Total Saved","💰"], ["—","Your Rating","⭐"], ["0","Total Trips","📊"], ["0","Badges","🏅"]].map(([n, l, ic]) => (
        <div key={l} style={{ background: COLORS.card, borderRadius: 16, padding: isMobile ? "14px 8px" : "20px 16px", textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: isMobile ? 18 : 24, marginBottom: 4 }}>{ic}</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: isMobile ? 18 : 24, color: COLORS.green }}>{n}</div>
          <div style={{ fontSize: isMobile ? 10 : 12, color: COLORS.muted, marginTop: 3 }}>{l}</div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ padding: isMobile ? "20px 20px 0" : 0 }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: isMobile ? 22 : 30, color: COLORS.navy, marginBottom: 6 }}>Your Activity</div>
      <div style={{ fontSize: 14, color: COLORS.muted, marginBottom: 24 }}>Track your rides, savings, and history.</div>
      {stats}
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: isMobile ? 17 : 22, color: COLORS.navy, marginBottom: 16 }}>Ride History</div>
      <div style={{ textAlign: "center", padding: "48px 20px", background: COLORS.card, borderRadius: 20, border: `1.5px dashed ${COLORS.border}` }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: COLORS.navy, marginBottom: 8 }}>No rides yet</div>
        <div style={{ fontSize: 14, color: COLORS.muted }}>Your completed rides will appear here.</div>
      </div>
    </div>
  );
}
