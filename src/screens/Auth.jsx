import { useState } from "react";
import { COLORS } from "../constants";
import Btn from "../components/Btn";
import Input from "../components/Input";
import { saveUser, logLogin } from "../utils/storage";

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const getInitials = (fullName) => {
    if (!fullName) return "??";
    const parts = fullName.trim().split(" ");
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const validatePhone = (p) => /^[6-9]\d{9}$/.test(p.replace(/\s/g, ""));

  const handleSubmit = () => {
    setError("");
    if (!email) { setError("Please enter your email."); return; }
    if (!password) { setError("Please enter your password."); return; }
    if (mode === "signup") {
      if (!name) { setError("Please enter your full name."); return; }
      if (!college) { setError("Please enter your college name."); return; }
      if (!phone) { setError("Please enter your WhatsApp / phone number."); return; }
      if (!validatePhone(phone)) { setError("Enter a valid 10-digit Indian mobile number."); return; }
    }
    const userData = {
      name: mode === "signup" ? name : email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
      email,
      phone: mode === "signup" ? phone.replace(/\s/g, "") : "",
      college: mode === "signup" ? college : "College not set — edit profile",
      initials: getInitials(mode === "signup" ? name : email.split("@")[0]),
      joinedAt: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };
    onLogin(userData);
    saveUser(userData);
    logLogin(userData);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: COLORS.bg, flexWrap: "wrap" }}>
      {/* Left panel */}
      <div style={{ flex: "1 1 340px", background: COLORS.navy, padding: "48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 40 }}>
          ride<span style={{ color: COLORS.green }}>junto</span>
        </div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 20 }}>
          Your campus.<br />Your rides.<br /><span style={{ color: COLORS.green }}>Your community.</span>
        </h2>
        <p style={{ color: COLORS.muted, lineHeight: 1.7, fontSize: 15, maxWidth: 320 }}>
          Verified students only. Safe, affordable, and always on time.
        </p>
        <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 16 }}>
          {["🎓 Student ID verified community", "🛡️ SOS + live ride tracking", "💳 UPI & Razorpay payments", "📞 Direct contact between riders"].map(t => (
            <div key={t} style={{ color: "#fff", fontSize: 14 }}>{t}</div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: "1 1 340px", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 32px" }}>
        <div style={{ width: "100%", maxWidth: 400 }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: COLORS.navy, marginBottom: 8 }}>
            {mode === "login" ? "Welcome back" : "Join RideJunto"}
          </h3>
          <p style={{ color: COLORS.muted, fontSize: 14, marginBottom: 28 }}>
            {mode === "login" ? "Sign in to your student account" : "Create your free student account"}
          </p>

          {mode === "signup" && (
            <>
              <Input label="Full Name" placeholder="e.g. Rahul Sharma" value={name} onChange={v => { setName(v); setError(""); }} icon="👤" />
              <Input label="College / University" placeholder="Amity University Noida" value={college} onChange={v => { setCollege(v); setError(""); }} icon="🎓" />
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 6 }}>📞 WhatsApp / Phone Number</div>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 13, color: COLORS.muted, fontWeight: 600, zIndex: 1 }}>+91</span>
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={phone}
                    maxLength={10}
                    onChange={e => { setPhone(e.target.value.replace(/\D/g, "")); setError(""); }}
                    style={{ width: "100%", padding: "12px 14px 12px 44px", border: `1.5px solid ${COLORS.border}`, borderRadius: 10, fontSize: 14, color: COLORS.navy, background: "#fff", outline: "none", transition: "border 0.2s", fontFamily: "'DM Sans', sans-serif" }}
                    onFocus={e => e.target.style.border = `1.5px solid ${COLORS.green}`}
                    onBlur={e => e.target.style.border = `1.5px solid ${COLORS.border}`}
                  />
                </div>
                <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 4 }}>Shared with riders/drivers you match with for direct contact.</div>
              </div>
            </>
          )}

          <Input label="College Email" placeholder="you@college.edu" value={email} onChange={v => { setEmail(v); setError(""); }} icon="✉️" />
          <Input label="Password" placeholder="••••••••" type="password" value={password} onChange={v => { setPassword(v); setError(""); }} icon="🔒" />

          {error && (
            <div style={{ background: COLORS.orange + "15", border: `1px solid ${COLORS.orange}44`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: COLORS.orange, marginBottom: 12 }}>
              ⚠️ {error}
            </div>
          )}

          {mode === "login" && (
            <div style={{ textAlign: "right", marginBottom: 14 }}>
              <span style={{ fontSize: 13, color: COLORS.green, cursor: "pointer", fontWeight: 600 }}>Forgot password?</span>
            </div>
          )}

          <Btn onClick={handleSubmit} style={{ width: "100%", borderRadius: 12, fontSize: 16, padding: "15px" }}>
            {mode === "login" ? "Sign In →" : "Create Account →"}
          </Btn>

          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0" }}>
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
            <span style={{ fontSize: 12, color: COLORS.muted }}>or</span>
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
          </div>

          <button
            onClick={() => {
              const gUser = { name: "Google User", email: "user@gmail.com", phone: "", college: "College not set", initials: "GU", joinedAt: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }) };
              onLogin(gUser);
              saveUser(gUser);
              logLogin(gUser);
            }}
            style={{ width: "100%", padding: "13px", border: `1.5px solid ${COLORS.border}`, borderRadius: 12, background: "#fff", fontSize: 14, fontWeight: 600, color: COLORS.navy, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer" }}>
            <span style={{ fontWeight: 700, fontSize: 16, color: "#4285F4" }}>G</span> Continue with Google
          </button>

          <div style={{ textAlign: "center", marginTop: 22, fontSize: 14, color: COLORS.muted }}>
            {mode === "login" ? "New here? " : "Already have an account? "}
            <span onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }} style={{ color: COLORS.green, fontWeight: 600, cursor: "pointer" }}>
              {mode === "login" ? "Create account" : "Sign in"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
