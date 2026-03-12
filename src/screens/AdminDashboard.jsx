import { useState, useEffect } from "react";
import { COLORS } from "../constants";
import { getUsers, getLogins, clearAll } from "../utils/storage";

const ADMIN_PASSWORD = "Abhii@2323";

function fmt(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function AdminDashboard({ onBack }) {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState("");
  const [tab, setTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [logins, setLogins] = useState([]);
  const [search, setSearch] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (authed) {
      setUsers(getUsers());
      setLogins(getLogins());
    }
  }, [authed]);

  const refresh = () => { setUsers(getUsers()); setLogins(getLogins()); };

  const handleClear = () => {
    clearAll();
    setUsers([]);
    setLogins([]);
    setConfirmClear(false);
  };

  // ── Login wall ────────────────────────────────────────────────────────────
  if (!authed) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: COLORS.navy }}>
      <div style={{ background: "#fff", borderRadius: 24, padding: "40px 36px", width: "100%", maxWidth: 380, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: COLORS.navy, marginBottom: 4 }}>
          🔐 Admin Panel
        </div>
        <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 28 }}>RideJunto — restricted access</div>

        <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 6 }}>Admin Password</div>
        <input
          type="password"
          placeholder="Enter admin password"
          value={pw}
          onChange={e => { setPw(e.target.value); setPwError(""); }}
          onKeyDown={e => e.key === "Enter" && (pw === ADMIN_PASSWORD ? setAuthed(true) : setPwError("Incorrect password."))}
          style={{ width: "100%", padding: "12px 14px", border: `1.5px solid ${pwError ? COLORS.orange : COLORS.border}`, borderRadius: 10, fontSize: 14, color: COLORS.navy, outline: "none", marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}
        />
        {pwError && <div style={{ fontSize: 12, color: COLORS.orange, marginBottom: 10 }}>⚠️ {pwError}</div>}

        <button
          onClick={() => pw === ADMIN_PASSWORD ? setAuthed(true) : setPwError("Incorrect password.")}
          style={{ width: "100%", padding: "13px", background: COLORS.green, color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 8 }}>
          Sign In →
        </button>
        <button onClick={onBack} style={{ width: "100%", padding: "11px", background: "transparent", color: COLORS.muted, border: `1.5px solid ${COLORS.border}`, borderRadius: 12, fontSize: 14, cursor: "pointer", marginTop: 10 }}>
          ← Back to App
        </button>
        <div style={{ marginTop: 16, fontSize: 11, color: COLORS.muted, textAlign: "center" }}>
          Default password: <code style={{ background: COLORS.bg, padding: "2px 6px", borderRadius: 4 }}>ridejunto@admin123</code>
        </div>
      </div>
    </div>
  );

  const filteredUsers = users.filter(u =>
    !search || u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.college?.toLowerCase().includes(search.toLowerCase()) ||
    u.phone?.includes(search)
  );

  const filteredLogins = logins.filter(l =>
    !search || l.name?.toLowerCase().includes(search.toLowerCase()) ||
    l.email?.toLowerCase().includes(search.toLowerCase())
  );

  // ── Dashboard ─────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: "#0F172A", fontFamily: "'DM Sans', sans-serif" }}>

      {/* Top bar */}
      <div style={{ background: "#1E293B", padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #334155", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button onClick={onBack} style={{ background: "transparent", border: "1px solid #334155", color: "#94A3B8", borderRadius: 8, padding: "6px 14px", fontSize: 13, cursor: "pointer" }}>← Back</button>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#fff" }}>
            ride<span style={{ color: COLORS.green }}>junto</span>
            <span style={{ fontSize: 12, fontWeight: 400, color: "#64748B", marginLeft: 10 }}>Admin Dashboard</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button onClick={refresh} style={{ background: COLORS.green + "22", border: `1px solid ${COLORS.green}44`, color: COLORS.green, borderRadius: 8, padding: "6px 14px", fontSize: 13, cursor: "pointer", fontWeight: 600 }}>↻ Refresh</button>
          <button onClick={() => setConfirmClear(true)} style={{ background: "#EF444422", border: "1px solid #EF444444", color: "#EF4444", borderRadius: 8, padding: "6px 14px", fontSize: 13, cursor: "pointer", fontWeight: 600 }}>🗑 Clear Data</button>
        </div>
      </div>

      <div style={{ padding: "32px" }}>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
          {[
            { label: "Total Registered", value: users.length, icon: "👥", color: COLORS.green },
            { label: "Total Logins", value: logins.length, icon: "🔑", color: "#60A5FA" },
            { label: "With Phone", value: users.filter(u => u.phone).length, icon: "📞", color: "#F59E0B" },
            { label: "Colleges", value: [...new Set(users.map(u => u.college).filter(Boolean))].length, icon: "🎓", color: "#A78BFA" },
          ].map(s => (
            <div key={s.label} style={{ background: "#1E293B", borderRadius: 16, padding: "20px", border: "1px solid #334155" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 30, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#64748B", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: 20 }}>
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
          <input
            placeholder="Search by name, email, college, phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", padding: "12px 14px 12px 42px", background: "#1E293B", border: "1px solid #334155", borderRadius: 12, fontSize: 14, color: "#fff", outline: "none", fontFamily: "'DM Sans', sans-serif" }}
          />
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "#1E293B", padding: 4, borderRadius: 12, width: "fit-content" }}>
          {[["users", "👥 Registered Users", users.length], ["logins", "🔑 Login History", logins.length]].map(([id, label, count]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              padding: "9px 20px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600,
              background: tab === id ? COLORS.green : "transparent",
              color: tab === id ? "#fff" : "#64748B",
              transition: "all 0.15s",
            }}>
              {label} <span style={{ opacity: 0.7, fontSize: 12 }}>({count})</span>
            </button>
          ))}
        </div>

        {/* Users Table */}
        {tab === "users" && (
          <div style={{ background: "#1E293B", borderRadius: 20, border: "1px solid #334155", overflow: "hidden" }}>
            <div style={{ padding: "16px 24px", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ color: "#94A3B8", fontSize: 13, fontWeight: 600 }}>
                {filteredUsers.length} user{filteredUsers.length !== 1 ? "s" : ""}
              </div>
            </div>
            {filteredUsers.length === 0 ? (
              <div style={{ padding: "60px", textAlign: "center", color: "#475569" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>👥</div>
                <div style={{ fontWeight: 600 }}>No users yet</div>
                <div style={{ fontSize: 13, marginTop: 6 }}>Users will appear here after they sign up.</div>
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "#0F172A" }}>
                      {["#", "Name", "Email", "Phone", "College", "Registered", "Last Seen", "Logins"].map(h => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((u, i) => (
                      <tr key={u.id} style={{ borderTop: "1px solid #334155", transition: "background 0.1s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "#0F172A"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <td style={{ padding: "14px 16px", color: "#475569", fontSize: 13 }}>{i + 1}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#fff", flexShrink: 0 }}>{u.initials}</div>
                            <span style={{ color: "#F1F5F9", fontWeight: 600, fontSize: 14 }}>{u.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: "14px 16px", color: "#94A3B8", fontSize: 13 }}>{u.email}</td>
                        <td style={{ padding: "14px 16px" }}>
                          {u.phone
                            ? <a href={`tel:+91${u.phone}`} style={{ color: COLORS.green, fontWeight: 600, fontSize: 13, textDecoration: "none" }}>+91 {u.phone}</a>
                            : <span style={{ color: "#475569", fontSize: 13 }}>—</span>}
                        </td>
                        <td style={{ padding: "14px 16px", color: "#94A3B8", fontSize: 13, maxWidth: 200 }}>{u.college || "—"}</td>
                        <td style={{ padding: "14px 16px", color: "#64748B", fontSize: 12, whiteSpace: "nowrap" }}>{fmt(u.registeredAt)}</td>
                        <td style={{ padding: "14px 16px", color: "#64748B", fontSize: 12, whiteSpace: "nowrap" }}>{fmt(u.lastSeen)}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ background: COLORS.green + "22", color: COLORS.green, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{u.loginCount || 1}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Login History Table */}
        {tab === "logins" && (
          <div style={{ background: "#1E293B", borderRadius: 20, border: "1px solid #334155", overflow: "hidden" }}>
            <div style={{ padding: "16px 24px", borderBottom: "1px solid #334155" }}>
              <div style={{ color: "#94A3B8", fontSize: 13, fontWeight: 600 }}>{filteredLogins.length} login event{filteredLogins.length !== 1 ? "s" : ""}</div>
            </div>
            {filteredLogins.length === 0 ? (
              <div style={{ padding: "60px", textAlign: "center", color: "#475569" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🔑</div>
                <div style={{ fontWeight: 600 }}>No logins yet</div>
                <div style={{ fontSize: 13, marginTop: 6 }}>Login activity will appear here.</div>
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "#0F172A" }}>
                      {["#", "Name", "Email", "Phone", "College", "Login Time"].map(h => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLogins.map((l, i) => (
                      <tr key={l.id} style={{ borderTop: "1px solid #334155" }}
                        onMouseEnter={e => e.currentTarget.style.background = "#0F172A"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <td style={{ padding: "14px 16px", color: "#475569", fontSize: 13 }}>{i + 1}</td>
                        <td style={{ padding: "14px 16px", color: "#F1F5F9", fontWeight: 600, fontSize: 14 }}>{l.name}</td>
                        <td style={{ padding: "14px 16px", color: "#94A3B8", fontSize: 13 }}>{l.email}</td>
                        <td style={{ padding: "14px 16px" }}>
                          {l.phone && l.phone !== "—"
                            ? <a href={`tel:+91${l.phone}`} style={{ color: COLORS.green, fontWeight: 600, fontSize: 13, textDecoration: "none" }}>+91 {l.phone}</a>
                            : <span style={{ color: "#475569", fontSize: 13 }}>—</span>}
                        </td>
                        <td style={{ padding: "14px 16px", color: "#94A3B8", fontSize: 13 }}>{l.college}</td>
                        <td style={{ padding: "14px 16px", color: "#64748B", fontSize: 12, whiteSpace: "nowrap" }}>
                          <span style={{ background: "#60A5FA22", color: "#60A5FA", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{fmt(l.time)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Confirm clear modal */}
      {confirmClear && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}>
          <div style={{ background: "#1E293B", borderRadius: 20, padding: 32, maxWidth: 360, width: "90%", border: "1px solid #334155" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#fff", marginBottom: 10 }}>Clear all data?</div>
            <div style={{ fontSize: 14, color: "#94A3B8", marginBottom: 24 }}>This will permanently delete all registered users and login history from this browser. This cannot be undone.</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={handleClear} style={{ flex: 1, padding: "12px", background: "#EF4444", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Yes, Delete All</button>
              <button onClick={() => setConfirmClear(false)} style={{ flex: 1, padding: "12px", background: "transparent", color: "#94A3B8", border: "1px solid #334155", borderRadius: 12, fontSize: 14, cursor: "pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
