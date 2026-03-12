import { COLORS } from "../constants";
import { CONTACTS } from "../data/mockData";
import { useBreakpoint } from "../hooks/useBreakpoint";
import Avatar from "../components/Avatar";
import Tag from "../components/Tag";
import Btn from "../components/Btn";

export default function ProfileTab({ user, onLogout }) {
  const { isMobile } = useBreakpoint();
  const name = user?.name || "Student";
  const email = user?.email || "—";
  const college = user?.college || "—";
  const initials = user?.initials || "?";
  const joinedAt = user?.joinedAt || "—";

  const profileHeader = (
    <div style={{ background: COLORS.navy, borderRadius: 24, padding: isMobile ? "28px 20px" : "36px 40px", marginBottom: 24, display: "flex", alignItems: "center", gap: isMobile ? 0 : 32, flexDirection: isMobile ? "column" : "row", textAlign: isMobile ? "center" : "left" }}>
      <Avatar initials={initials} size={isMobile ? 72 : 90} bg={COLORS.green} />
      <div style={{ marginTop: isMobile ? 14 : 0, flex: 1 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: isMobile ? 22 : 28, color: "#fff" }}>{name}</div>
        <div style={{ fontSize: 14, color: COLORS.muted, marginTop: 4 }}>{email}</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 3 }}>🎓 {college}</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>Member since {joinedAt}</div>
        <div style={{ display: "flex", justifyContent: isMobile ? "center" : "flex-start", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
          <Tag color={COLORS.green}>✓ Verified Student</Tag>
          <Tag>⭐ New Member</Tag>
        </div>
      </div>
      {!isMobile && (
        <Btn variant="ghost" style={{ borderColor: "rgba(255,255,255,0.2)", color: "#fff", flexShrink: 0 }}>Edit Profile</Btn>
      )}
    </div>
  );

  // Account details card — shows what was entered at signup
  const accountDetails = (
    <div style={{ background: COLORS.card, borderRadius: 20, overflow: "hidden", border: `1px solid ${COLORS.border}`, marginBottom: 16 }}>
      <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: COLORS.muted, letterSpacing: 1, textTransform: "uppercase" }}>
        🪪 Account Details
      </div>
      {[
        ["👤 Full Name", name],
        ["✉️ Email", email],
        ["📞 Phone", user?.phone ? `+91 ${user.phone}` : "Not set — add in profile"],
        ["🎓 College", college],
        ["📅 Joined", joinedAt],
      ].map(([label, val]) => (
        <div key={label} style={{ padding: "13px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, color: COLORS.muted }}>{label}</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.navy, maxWidth: 200, textAlign: "right", wordBreak: "break-all" }}>{val}</span>
        </div>
      ))}
    </div>
  );

  const statsGrid = (
    <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
      {[["🛵","0 Rides Taken","Get started!"], ["💰","₹0 Saved","Start riding"], ["⭐","No ratings yet","Complete a ride"], ["🤝","0 Rides Offered","Offer your first!"]].map(([ic,t,s]) => (
        <div key={t} style={{ background: COLORS.card, borderRadius: 18, padding: "18px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 26, marginBottom: 8 }}>{ic}</div>
          <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.navy }}>{t}</div>
          <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 3 }}>{s}</div>
        </div>
      ))}
    </div>
  );

  const settingsMenu = (
    <div style={{ background: COLORS.card, borderRadius: 20, overflow: "hidden", border: `1px solid ${COLORS.border}`, marginBottom: 16 }}>
      <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: COLORS.muted, letterSpacing: 1, textTransform: "uppercase" }}>Settings</div>
      {["📋 My Preferences", "🔔 Notifications", "🛡️ Safety Settings", "💳 Payment Methods"].map((item, i, arr) => (
        <div key={item} style={{ padding: "15px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", borderBottom: i < arr.length - 1 ? `1px solid ${COLORS.border}` : "none", transition: "background 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.background = COLORS.bg}
          onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
          <span style={{ fontSize: 14, fontWeight: 500, color: COLORS.navy }}>{item}</span>
          <span style={{ color: COLORS.muted, fontSize: 18 }}>›</span>
        </div>
      ))}
    </div>
  );

  const contactSection = (
    <div style={{ background: COLORS.card, borderRadius: 20, overflow: "hidden", border: `1px solid ${COLORS.border}`, marginBottom: 16 }}>
      <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: COLORS.muted, letterSpacing: 1, textTransform: "uppercase" }}>❓ Contact & Support</div>
      {CONTACTS.map((c, i) => (
        <a key={c.value} href={c.href} target="_blank" rel="noopener noreferrer"
          style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 20px", borderBottom: i < CONTACTS.length - 1 ? `1px solid ${COLORS.border}` : "none", textDecoration: "none", transition: "background 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.background = COLORS.bg}
          onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: c.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.navy }}>{c.label}</div>
            <div style={{ fontSize: 13, color: c.color, fontWeight: 500, marginTop: 2 }}>{c.value}</div>
          </div>
          <span style={{ fontSize: 18, color: c.color }}>↗</span>
        </a>
      ))}
    </div>
  );

  return (
    <div style={{ padding: isMobile ? "20px 20px 0" : 0 }}>
      {profileHeader}
      {statsGrid}
      {isMobile ? (
        <>
          {accountDetails}
          {settingsMenu}
          {contactSection}
          <Btn variant="ghost" onClick={onLogout} style={{ width: "100%", marginBottom: 24, color: COLORS.orange, borderColor: COLORS.orange + "44" }}>Sign Out</Btn>
        </>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 0 }}>
            <div>
              {accountDetails}
              {settingsMenu}
              <Btn variant="ghost" onClick={onLogout} style={{ width: "100%", color: COLORS.orange, borderColor: COLORS.orange + "44" }}>Sign Out</Btn>
            </div>
            <div>{contactSection}</div>
          </div>
        </>
      )}
    </div>
  );
}
