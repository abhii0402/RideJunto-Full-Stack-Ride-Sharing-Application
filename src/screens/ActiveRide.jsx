import { useState, useEffect } from "react";
import { COLORS } from "../constants";
import Avatar from "../components/Avatar";
import Btn from "../components/Btn";
import FakeMap from "../components/FakeMap";

const STAGES = {
  pickup:  { label: "Driver heading to you", eta: "3 min",  next: "enroute" },
  enroute: { label: "On the way! 🛵",        eta: "12 min", next: "arrived" },
  arrived: { label: "You've arrived! 🎉",    eta: "0 min",  next: null },
};

export default function ActiveRide({ ride, onEnd, isMobile }) {
  const [stage, setStage] = useState("pickup");
  const [elapsed, setElapsed] = useState(0);
  const info = STAGES[stage];

  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const stageBar = (
    <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
      {["pickup","enroute","arrived"].map((s, i) => (
        <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: ["pickup","enroute","arrived"].indexOf(stage) >= i ? COLORS.green : COLORS.border, transition: "background 0.4s" }} />
      ))}
    </div>
  );

  const driverCard = (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20, padding: 20, background: COLORS.bg, borderRadius: 18 }}>
      <Avatar initials={ride.avatar} size={56} bg={COLORS.green} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: COLORS.navy }}>{ride.driver}</div>
        <div style={{ fontSize: 13, color: COLORS.muted }}>⭐ {ride.rating} · Student Verified · {ride.from} → {ride.to}</div>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button style={{ width: 46, height: 46, borderRadius: "50%", background: COLORS.green + "18", border: "none", fontSize: 22, cursor: "pointer" }}>💬</button>
        <button style={{ width: 46, height: 46, borderRadius: "50%", background: COLORS.green + "18", border: "none", fontSize: 22, cursor: "pointer" }}>📞</button>
      </div>
    </div>
  );

  const statsRow = (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
      {[["⏱️","Live",`${elapsed}s`],["💳","Amount",`₹${ride.price}`],["🛡️","Tracking","Active"]].map(([ic,label,val]) => (
        <div key={label} style={{ background: COLORS.bg, borderRadius: 16, padding: "14px 10px", textAlign: "center" }}>
          <div style={{ fontSize: 22 }}>{ic}</div>
          <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 5 }}>{label}</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy, marginTop: 2 }}>{val}</div>
        </div>
      ))}
    </div>
  );

  const actionButtons = (
    <div style={{ display: "flex", gap: 12 }}>
      {info.next ? (
        <Btn onClick={() => setStage(info.next)} style={{ flex: 1, borderRadius: 14 }}>
          {stage === "pickup" ? "Driver Arrived →" : "Complete Ride →"}
        </Btn>
      ) : (
        <Btn onClick={onEnd} style={{ flex: 1, borderRadius: 14 }}>⭐ Rate & Done</Btn>
      )}
      <Btn variant="danger" onClick={onEnd} style={{ borderRadius: 14, padding: "14px 20px", fontSize: 15 }}>🆘 SOS</Btn>
    </div>
  );

  const statusBadge = (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: 10, height: 10, borderRadius: "50%", background: stage === "arrived" ? COLORS.green : COLORS.orange, boxShadow: `0 0 0 4px ${stage === "arrived" ? COLORS.green : COLORS.orange}22`, flexShrink: 0 }} />
      <div>
        <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.navy }}>{info.label}</div>
        {stage !== "arrived" && <div style={{ fontSize: 13, color: COLORS.muted }}>ETA: <strong style={{ color: COLORS.green }}>{info.eta}</strong></div>}
      </div>
    </div>
  );

  /* Desktop: map left, details right */
  if (!isMobile) return (
    <div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: COLORS.navy, marginBottom: 24 }}>🛵 Active Ride</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 28, alignItems: "start" }}>
        <div style={{ background: COLORS.card, borderRadius: 24, overflow: "hidden", height: 480, border: `1px solid ${COLORS.border}` }}>
          <FakeMap stage={stage} />
        </div>
        <div style={{ background: COLORS.card, borderRadius: 24, padding: 28, border: `1px solid ${COLORS.border}` }}>
          {stageBar}
          {statusBadge}
          <div style={{ height: 1, background: COLORS.border, margin: "20px 0" }} />
          {driverCard}
          {statsRow}
          {actionButtons}
        </div>
      </div>
    </div>
  );

  /* Mobile: stacked */
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)" }}>
      <div style={{ flex: 1, position: "relative", minHeight: 260 }}>
        <FakeMap stage={stage} />
        <div style={{ position: "absolute", top: 14, left: 14, right: 14, background: "rgba(255,255,255,0.96)", backdropFilter: "blur(10px)", borderRadius: 16, padding: "12px 16px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
          {statusBadge}
        </div>
      </div>
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "20px 20px 24px", boxShadow: "0 -4px 30px rgba(0,0,0,0.1)" }}>
        <div style={{ width: 36, height: 4, background: COLORS.border, borderRadius: 2, margin: "0 auto 16px" }} />
        {stageBar}
        {driverCard}
        {statsRow}
        {actionButtons}
      </div>
    </div>
  );
}
