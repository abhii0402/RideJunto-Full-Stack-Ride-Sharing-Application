import { useState } from "react";
import { COLORS } from "../constants";
import { useBreakpoint } from "../hooks/useBreakpoint";
import Btn from "../components/Btn";
import Input from "../components/Input";
import LocationInput from "../components/LocationInput";

export default function OfferTab({ onDone, user }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState("2");
  const [price, setPrice] = useState("");
  const [phone, setPhone] = useState(user?.phone || "");
  const [submitted, setSubmitted] = useState(false);
  const [womenOnly, setWomenOnly] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleError, setVehicleError] = useState("");

  // Default date to today
  const todayISO = new Date().toISOString().split("T")[0];

  const formatDate = (iso) => {
    if (!iso) return "Flexible";
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  };

  const handlePost = () => {
    setPhoneError("");
    setVehicleError("");
    const cleanPhone = phone.replace(/\s/g, "");
    if (!cleanPhone) { setPhoneError("Please enter your contact number."); return; }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) { setPhoneError("Enter a valid 10-digit Indian mobile number."); return; }
    if (!vehicleType) { setVehicleError("Please select your vehicle type."); return; }
    if (!vehicleNumber.trim()) { setVehicleError("Please enter your vehicle number."); return; }
    if (!/^[A-Z]{2}[0-9]{1,2}[A-Z]{1,3}[0-9]{4}$/.test(vehicleNumber.replace(/[\s-]/g, "").toUpperCase())) {
      setVehicleError("Enter a valid Indian vehicle number (e.g. DL01AB1234)."); return;
    }

    const initials = user?.initials || "?";
    const driverName = user?.name ? user.name.split(" ")[0] + " " + (user.name.split(" ")[1]?.[0] || "") + "." : "You";
    const newRide = {
      id: Date.now(),
      driver: driverName.trim(),
      avatar: initials,
      from: from || "Campus",
      to: to || "Destination",
      date: formatDate(date || todayISO),
      time: time || "Flexible",
      seats: parseInt(seats),
      price: parseInt(price) || 30,
      rating: null,
      tags: womenOnly ? ["Women-only"] : [],
      verified: true,
      driverPhone: cleanPhone,
      vehicleType,
      vehicleNumber: vehicleNumber.replace(/[\s-]/g, "").toUpperCase(),
    };
    setSubmitted(true);
    onDone(newRide);
  };
  const { isMobile } = useBreakpoint();

  if (submitted) return (
    <div style={{ minHeight: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 40, gap: 16 }}>
      <div style={{ fontSize: 80 }}>🎉</div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: COLORS.navy }}>Ride Posted!</div>
      <div style={{ color: COLORS.muted, fontSize: 15, maxWidth: 380 }}>
        Your ride from <strong>{from || "Campus"}</strong> to <strong>{to || "City"}</strong> on <strong>{formatDate(date || todayISO)}</strong> is now live. Students can see and book it.
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
        <Btn onClick={onDone}>Back to Home</Btn>
        <Btn variant="ghost" onClick={() => { setSubmitted(false); setFrom(""); setTo(""); setDate(""); setTime(""); setPrice(""); }}>Post Another</Btn>
      </div>
    </div>
  );

  const formContent = (
    <>
      <div style={{ background: COLORS.card, borderRadius: 20, padding: 24, marginBottom: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: COLORS.navy, marginBottom: 16 }}>📍 Route Details</div>
        <LocationInput label="Pickup Point" placeholder="Starting from..." value={from} onChange={setFrom} icon="🟢" showDetect={true} />
        <LocationInput label="Drop-off Point" placeholder="Going to..." value={to} onChange={setTo} icon="📍" />

        {/* Date picker */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 6 }}>📅 Ride Date</div>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 15, zIndex: 1 }}>📅</span>
            <input
              type="date"
              value={date || todayISO}
              min={todayISO}
              onChange={e => setDate(e.target.value)}
              style={{
                width: "100%", padding: "12px 14px 12px 38px",
                border: `1.5px solid ${COLORS.border}`, borderRadius: 10,
                fontSize: 14, color: COLORS.navy, background: "#fff",
                outline: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={e => e.target.style.border = `1.5px solid ${COLORS.green}`}
              onBlur={e => e.target.style.border = `1.5px solid ${COLORS.border}`}
            />
          </div>
          {(date || todayISO) && (
            <div style={{ fontSize: 12, color: COLORS.green, fontWeight: 600, marginTop: 5 }}>
              📆 {formatDate(date || todayISO)}
            </div>
          )}
        </div>

        <Input label="Departure Time" placeholder="e.g. 8:30 AM" value={time} onChange={setTime} icon="🕐" />

        {/* Contact phone */}
        <div style={{ marginBottom: 4 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 6 }}>📞 Your Contact Number</div>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 13, color: COLORS.muted, fontWeight: 600, zIndex: 1 }}>+91</span>
            <input
              type="tel"
              placeholder="10-digit WhatsApp number"
              value={phone}
              maxLength={10}
              onChange={e => { setPhone(e.target.value.replace(/\D/g, "")); setPhoneError(""); }}
              style={{ width: "100%", padding: "12px 14px 12px 44px", border: `1.5px solid ${phoneError ? COLORS.orange : COLORS.border}`, borderRadius: 10, fontSize: 14, color: COLORS.navy, background: "#fff", outline: "none", transition: "border 0.2s", fontFamily: "'DM Sans', sans-serif" }}
              onFocus={e => e.target.style.border = `1.5px solid ${COLORS.green}`}
              onBlur={e => e.target.style.border = `1.5px solid ${phoneError ? COLORS.orange : COLORS.border}`}
            />
          </div>
          {phoneError && <div style={{ fontSize: 12, color: COLORS.orange, marginTop: 4 }}>⚠️ {phoneError}</div>}
          {!phoneError && <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 4 }}>Shared only with confirmed riders for coordination.</div>}
        </div>
      </div>

      <div style={{ background: COLORS.card, borderRadius: 20, padding: 24, marginBottom: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", border: `1px solid ${vehicleError ? COLORS.orange : COLORS.border}` }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: COLORS.navy, marginBottom: 16 }}>🚗 Vehicle Details</div>

        {/* Vehicle type selector */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 10 }}>Vehicle Type</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
            {[
              { type: "Car",    icon: "🚗" },
              { type: "Bike",   icon: "🏍️" },
              { type: "Scooty", icon: "🛵" },
              { type: "Auto",   icon: "🛺" },
            ].map(({ type, icon }) => (
              <button key={type} onClick={() => { setVehicleType(type); setVehicleError(""); }} style={{
                padding: "12px 6px", borderRadius: 14, border: `1.5px solid ${vehicleType === type ? COLORS.green : COLORS.border}`,
                background: vehicleType === type ? COLORS.green + "15" : "#fff",
                cursor: "pointer", transition: "all 0.15s", display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
              }}>
                <span style={{ fontSize: 24 }}>{icon}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: vehicleType === type ? COLORS.green : COLORS.muted }}>{type}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle number */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 6 }}>🔢 Vehicle Number</div>
          <input
            type="text"
            placeholder="e.g. DL 01 AB 1234"
            value={vehicleNumber}
            maxLength={13}
            onChange={e => { setVehicleNumber(e.target.value.toUpperCase()); setVehicleError(""); }}
            style={{
              width: "100%", padding: "12px 14px",
              border: `1.5px solid ${vehicleError ? COLORS.orange : COLORS.border}`, borderRadius: 10,
              fontSize: 14, color: COLORS.navy, background: "#fff", outline: "none",
              fontFamily: "'DM Sans', sans-serif", letterSpacing: 2, fontWeight: 600, transition: "border 0.2s",
            }}
            onFocus={e => e.target.style.border = `1.5px solid ${COLORS.green}`}
            onBlur={e => e.target.style.border = `1.5px solid ${vehicleError ? COLORS.orange : COLORS.border}`}
          />
          {vehicleError
            ? <div style={{ fontSize: 12, color: COLORS.orange, marginTop: 4 }}>⚠️ {vehicleError}</div>
            : <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 4 }}>Shown to riders after booking for verification & safety.</div>
          }
        </div>
      </div>

      <div style={{ background: COLORS.card, borderRadius: 20, padding: 24, marginBottom: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: COLORS.navy, marginBottom: 16 }}>⚙️ Ride Settings</div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 10 }}>Available Seats</div>
          <div style={{ display: "flex", gap: 10 }}>
            {["1","2","3","4"].map(n => (
              <button key={n} onClick={() => setSeats(n)} style={{
                width: 48, height: 48, borderRadius: 12,
                border: `1.5px solid ${seats === n ? COLORS.green : COLORS.border}`,
                background: seats === n ? COLORS.green + "15" : "#fff",
                color: seats === n ? COLORS.green : COLORS.muted,
                fontWeight: 700, fontSize: 17, cursor: "pointer", transition: "all 0.15s",
              }}>{n}</button>
            ))}
          </div>
        </div>
        <Input label="Price per Seat (₹)" placeholder="Suggested: ₹30" value={price} onChange={setPrice} icon="💰" />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", background: COLORS.bg, borderRadius: 14, cursor: "pointer" }} onClick={() => setWomenOnly(!womenOnly)}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.navy }}>🚺 Women-only ride</div>
            <div style={{ fontSize: 12, color: COLORS.muted }}>Restrict bookings to women students only</div>
          </div>
          <div style={{ width: 46, height: 26, borderRadius: 13, background: womenOnly ? COLORS.green : COLORS.border, position: "relative", transition: "background 0.2s", flexShrink: 0 }}>
            <div style={{ position: "absolute", top: 3, left: womenOnly ? 23 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
          </div>
        </div>
      </div>

    <Btn onClick={handlePost} style={{ width: "100%", borderRadius: 14, fontSize: 16, padding: "16px" }}>
        🚀 Post Ride
      </Btn>
    </>
  );

  return (
    <div style={{ padding: isMobile ? "20px 20px 0" : 0 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: isMobile ? 22 : 30, color: COLORS.navy }}>Offer a Ride</div>
        <div style={{ fontSize: 14, color: COLORS.muted, marginTop: 6 }}>Share your route and earn while helping peers commute.</div>
      </div>

      {isMobile ? formContent : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
          <div>{formContent}</div>
          <div>
            <div style={{ background: COLORS.navy, borderRadius: 20, padding: 28, color: "#fff" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 20 }}>💡 Tips for Drivers</div>
              {[
                ["🕐", "Post rides 30 mins ahead", "Gives students time to find and book your ride."],
                ["💬", "Respond quickly", "Students pick drivers who confirm fast."],
                ["⭐", "Keep your rating high", "Riders trust drivers with 4.5+ ratings."],
                ["🚺", "Use women-only wisely", "Great for female students commuting late."],
                ["💰", "Price fairly", "₹20–₹60 is the sweet spot for campus routes."],
              ].map(([ic, t, d]) => (
                <div key={t} style={{ display: "flex", gap: 14, marginBottom: 18 }}>
                  <span style={{ fontSize: 22, flexShrink: 0 }}>{ic}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", marginTop: 2 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
