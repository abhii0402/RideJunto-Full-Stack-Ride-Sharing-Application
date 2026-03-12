import { useState } from "react";
import { COLORS } from "../constants";
import Avatar from "./Avatar";
import Tag from "./Tag";
import Btn from "./Btn";

export default function RideCard({ ride, onBook }) {
  const [stage, setStage] = useState("idle"); // idle | modal | booked
  const [riderPhone, setRiderPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const validatePhone = (p) => /^[6-9]\d{9}$/.test(p.replace(/\s/g, ""));

  const handleConfirmBook = () => {
    setPhoneError("");
    if (!riderPhone) { setPhoneError("Please enter your phone number."); return; }
    if (!validatePhone(riderPhone)) { setPhoneError("Enter a valid 10-digit Indian mobile number."); return; }
    setStage("booked");
    onBook({ ...ride, riderPhone: riderPhone.replace(/\s/g, "") });
  };

  return (
    <div style={{
      background: COLORS.card, borderRadius: 18, padding: "16px", marginBottom: 12,
      boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
      border: `1.5px solid ${stage === "booked" ? COLORS.green : COLORS.border}`, transition: "all 0.2s"
    }}>
      {/* Driver row */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
        <Avatar initials={ride.avatar} size={40} bg={ride.id % 2 === 0 ? COLORS.orange + "dd" : COLORS.green} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontWeight: 700, fontSize: 15, color: COLORS.navy }}>{ride.driver}</span>
            {ride.verified && <span style={{ fontSize: 11, color: COLORS.green, fontWeight: 600 }}>✓ Verified</span>}
          </div>
          <div style={{ fontSize: 13, color: COLORS.muted }}>⭐ {ride.rating ?? "New"}</div>
        </div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: COLORS.green }}>
          ₹{ride.price}
        </div>
      </div>

      {/* Route */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, background: COLORS.bg, borderRadius: 10, padding: "10px 12px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: COLORS.muted }}>From</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy }}>{ride.from}</div>
        </div>
        <div style={{ color: COLORS.muted }}>→</div>
        <div style={{ flex: 1, textAlign: "right" }}>
          <div style={{ fontSize: 12, color: COLORS.muted }}>To</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy }}>{ride.to}</div>
        </div>
      </div>

      {/* Date + Time + Vehicle */}
      {(ride.date || ride.time || ride.vehicleType) && (
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
          {ride.date && (
            <div style={{ display: "flex", alignItems: "center", gap: 5, background: COLORS.navy + "0d", borderRadius: 8, padding: "5px 10px", fontSize: 12, color: COLORS.navy, fontWeight: 600 }}>
              <span>📅</span> {ride.date}
            </div>
          )}
          {ride.time && (
            <div style={{ display: "flex", alignItems: "center", gap: 5, background: COLORS.green + "12", borderRadius: 8, padding: "5px 10px", fontSize: 12, color: COLORS.greenDark, fontWeight: 600 }}>
              <span>🕐</span> {ride.time}
            </div>
          )}
          {ride.vehicleType && (
            <div style={{ display: "flex", alignItems: "center", gap: 5, background: "#8B5CF615", borderRadius: 8, padding: "5px 10px", fontSize: 12, color: "#6D28D9", fontWeight: 600 }}>
              <span>{ride.vehicleType === "Car" ? "🚗" : ride.vehicleType === "Bike" ? "🏍️" : ride.vehicleType === "Scooty" ? "🛵" : "🛺"}</span>
              {ride.vehicleType}
              {ride.vehicleNumber && <span style={{ letterSpacing: 1 }}>· {ride.vehicleNumber}</span>}
            </div>
          )}
        </div>
      )}

      {/* Tags + Book button */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {ride.tags?.map(t => <Tag key={t}>{t}</Tag>)}
          <Tag color={ride.seats > 2 ? COLORS.green : COLORS.orange}>
            {ride.seats} seat{ride.seats > 1 ? "s" : ""} left
          </Tag>
        </div>
        {stage === "booked"
          ? <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.green }}>✓ Booked</span>
          : <Btn small onClick={() => setStage("modal")}>Book →</Btn>
        }
      </div>

      {/* After booking — show driver contact + vehicle */}
      {stage === "booked" && (ride.driverPhone || ride.vehicleType) && (
        <div style={{ marginTop: 12, background: COLORS.green + "10", border: `1px solid ${COLORS.green}33`, borderRadius: 12, padding: "14px" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.navy, marginBottom: 10 }}>✅ Booking Confirmed — Driver Info</div>

          {/* Vehicle badge */}
          {ride.vehicleType && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", borderRadius: 10, padding: "10px 12px", marginBottom: 10, border: `1px solid ${COLORS.border}` }}>
              <span style={{ fontSize: 22 }}>{ride.vehicleType === "Car" ? "🚗" : ride.vehicleType === "Bike" ? "🏍️" : ride.vehicleType === "Scooty" ? "🛵" : "🛺"}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy }}>{ride.vehicleType}</div>
                {ride.vehicleNumber && (
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#6D28D9", letterSpacing: 2, marginTop: 2 }}>{ride.vehicleNumber}</div>
                )}
              </div>
              <div style={{ marginLeft: "auto", fontSize: 11, color: COLORS.muted, textAlign: "right" }}>Check this number<br/>before boarding</div>
            </div>
          )}

          {ride.driverPhone && (
            <div style={{ display: "flex", gap: 8 }}>
              <a href={`tel:+91${ride.driverPhone}`}
                style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "9px", borderRadius: 10, background: COLORS.navy, color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                📞 Call Driver
              </a>
              <a href={`https://wa.me/91${ride.driverPhone}`} target="_blank" rel="noopener noreferrer"
                style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "9px", borderRadius: 10, background: "#25D366", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                💬 WhatsApp
              </a>
            </div>
          )}
        </div>
      )}

      {/* Booking modal inline */}
      {stage === "modal" && (
        <div style={{ marginTop: 14, background: COLORS.bg, borderRadius: 16, padding: "16px", border: `1.5px solid ${COLORS.border}` }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: COLORS.navy, marginBottom: 4 }}>Confirm Booking</div>
          <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 14 }}>
            Enter your phone number so <strong>{ride.driver}</strong> can contact you.
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 6 }}>📞 Your WhatsApp / Phone</div>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 12, color: COLORS.muted, fontWeight: 600, zIndex: 1 }}>+91</span>
              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={riderPhone}
                maxLength={10}
                onChange={e => { setRiderPhone(e.target.value.replace(/\D/g, "")); setPhoneError(""); }}
                style={{ width: "100%", padding: "10px 12px 10px 40px", border: `1.5px solid ${phoneError ? COLORS.orange : COLORS.border}`, borderRadius: 10, fontSize: 14, color: COLORS.navy, background: "#fff", outline: "none", fontFamily: "'DM Sans', sans-serif" }}
                onFocus={e => e.target.style.border = `1.5px solid ${COLORS.green}`}
                onBlur={e => e.target.style.border = `1.5px solid ${phoneError ? COLORS.orange : COLORS.border}`}
              />
            </div>
            {phoneError
              ? <div style={{ fontSize: 12, color: COLORS.orange, marginTop: 4 }}>⚠️ {phoneError}</div>
              : <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 4 }}>Shared only with your driver for coordination.</div>
            }
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={handleConfirmBook} style={{ flex: 1, borderRadius: 10, padding: "11px" }}>Confirm Booking ✓</Btn>
            <Btn variant="ghost" onClick={() => { setStage("idle"); setPhoneError(""); setRiderPhone(""); }} style={{ borderRadius: 10, padding: "11px 16px" }}>Cancel</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
