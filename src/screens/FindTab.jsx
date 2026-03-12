import { useState } from "react";
import { COLORS } from "../constants";
import { useBreakpoint } from "../hooks/useBreakpoint";
import LocationInput from "../components/LocationInput";
import RideCard from "../components/RideCard";
import Btn from "../components/Btn";

const FILTERS = ["All", "Women-only", "Bike", "AC", "Quiet Ride", "Music OK"];

export default function FindTab({ onBook, rides = [] }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const { isMobile } = useBreakpoint();

  const filtered = rides.filter(r => {
    const matchFilter = filter === "All" || r.tags?.includes(filter);
    const matchSearch = !search || r.from?.toLowerCase().includes(search.toLowerCase()) || r.to?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const emptyState = (
    <div style={{ textAlign: "center", padding: "60px 20px", background: COLORS.card, borderRadius: 20, border: `1.5px dashed ${COLORS.border}` }}>
      <div style={{ fontSize: 52, marginBottom: 14 }}>🔍</div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: COLORS.navy, marginBottom: 10 }}>
        {search || filter !== "All" ? "No rides match your search" : "No rides available yet"}
      </div>
      <div style={{ fontSize: 14, color: COLORS.muted, marginBottom: 24, maxWidth: 320, margin: "0 auto 24px" }}>
        {search || filter !== "All"
          ? "Try a different search or filter."
          : "Rides posted by students will appear here. Be the first to offer one!"}
      </div>
      {(search || filter !== "All") && (
        <Btn small variant="ghost" onClick={() => { setSearch(""); setFilter("All"); }}>Clear Filters</Btn>
      )}
    </div>
  );

  return (
    <div style={{ padding: isMobile ? "20px 20px 0" : 0 }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: isMobile ? 22 : 30, color: COLORS.navy, marginBottom: 6 }}>Find a Ride</div>
      <div style={{ fontSize: 14, color: COLORS.muted, marginBottom: 20 }}>
        {rides.length > 0 ? `${rides.length} ride${rides.length > 1 ? "s" : ""} available` : "No rides posted yet — check back soon."}
      </div>

      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: isMobile ? "wrap" : "nowrap", marginBottom: 20 }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <LocationInput placeholder="Search by destination..." value={search} onChange={setSearch} icon="🔍" showDetect={true} />
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "10px 16px", borderRadius: 20, whiteSpace: "nowrap",
              border: `1.5px solid ${filter === f ? COLORS.green : COLORS.border}`,
              background: filter === f ? COLORS.green + "15" : "#fff",
              color: filter === f ? COLORS.green : COLORS.muted,
              fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s",
            }}>{f}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? emptyState : (
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
          {filtered.map(r => <RideCard key={r.id} ride={r} onBook={onBook} />)}
        </div>
      )}
    </div>
  );
}
