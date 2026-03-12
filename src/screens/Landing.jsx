import { useState, useEffect } from "react";
import { COLORS } from "../constants";
import { RIDES, CONTACTS } from "../data/mockData";
import Btn from "../components/Btn";
import LocationInput from "../components/LocationInput";

export default function Landing({ onEnter }) {
  const [scrolled, setScrolled] = useState(false);
  const [heroFrom, setHeroFrom] = useState("");
  const [heroTo, setHeroTo] = useState("");
  const safeTop = "var(--safe-top)";

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const features = [
    { icon: "🎓", title: "Students Only", desc: "Verified college IDs ensure you're always riding with peers from your campus." },
    { icon: "💸", title: "Split the Cost", desc: "Share rides and cut daily commute costs by up to 70% compared to cabs." },
    { icon: "🛡️", title: "Safe by Design", desc: "Real-time SOS, ID verification, ride tracking & women-only ride options." },
    { icon: "📍", title: "Live GPS", desc: "Optimized routes synced with class schedules. Never miss a lecture again." },
    { icon: "💳", title: "Cashless Payments", desc: "Pay via UPI or Razorpay. Transparent pricing, zero cash headaches." },
    { icon: "⭐", title: "Peer Ratings", desc: "Rate drivers and riders after every trip. Community accountability built in." },
  ];

  const steps = [
    { n: "01", title: "Sign Up with College ID", desc: "Verify your student email to join your campus community." },
    { n: "02", title: "Find or Offer a Ride", desc: "Search available rides or post your own route and earn by sharing." },
    { n: "03", title: "Ride Together", desc: "Match, confirm, and ride. Pay seamlessly via UPI after arrival." },
  ];

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh" }}>
      {/* Nav */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        paddingLeft: "5%",
        paddingRight: "5%",
        paddingTop: safeTop,
        height: `calc(64px + ${safeTop})`,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(244,241,235,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? `1px solid ${COLORS.border}` : "none",
        transition: "all 0.3s"
      }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: COLORS.navy }}>
          ride<span style={{ color: COLORS.green }}>junto</span>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Btn onClick={onEnter} variant="ghost" small>Log in</Btn>
          <Btn onClick={onEnter} small>Sign up free →</Btn>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: `calc(100px + ${safeTop}) 5% 60px`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: "-5%", top: "10%", width: 520, height: 520, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.green}18 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", display: "flex", gap: 60, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 420px" }}>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(42px, 6vw, 72px)", fontWeight: 800, color: COLORS.navy, lineHeight: 1.05, marginBottom: 20 }}>
              Commute smarter.<br />
              <span style={{ color: COLORS.green }}>Spend less.</span><br />
              Ride together.
            </h1>
            <p style={{ fontSize: 17, color: COLORS.muted, lineHeight: 1.7, marginBottom: 36, maxWidth: 440 }}>
              India's first peer-to-peer ride-sharing app built exclusively for college students.
            </p>
            {/* Quick location search */}
            <div style={{ background: "#fff", borderRadius: 18, padding: 16, marginBottom: 24, boxShadow: "0 8px 32px rgba(0,0,0,0.1)", maxWidth: 480 }}>
              <LocationInput placeholder="Where are you starting from?" value={heroFrom} onChange={setHeroFrom} icon="🟢" showDetect={true} />
              <LocationInput placeholder="Where are you going?" value={heroTo} onChange={setHeroTo} icon="📍" />
              <Btn onClick={onEnter} style={{ width: "100%", borderRadius: 12, marginTop: 4 }}>Find Rides →</Btn>
            </div>
            <div style={{ display: "flex", gap: 32, marginTop: 40, flexWrap: "wrap" }}>
              {[["5,000+", "Students"], ["50K+", "Rides Shared"], ["4.8★", "Avg Rating"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, color: COLORS.navy }}>{n}</div>
                  <div style={{ fontSize: 13, color: COLORS.muted }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* App preview card */}
          <div style={{ flex: "1 1 320px", display: "flex", justifyContent: "center" }}>
            <div style={{ width: 300, background: COLORS.navy, borderRadius: 32, padding: 20, boxShadow: "0 40px 80px rgba(13,27,42,0.25)", border: `4px solid ${COLORS.navyLight}` }}>
              <div style={{ background: COLORS.navyLight, borderRadius: 20, padding: 16, marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 8, fontWeight: 600, letterSpacing: 1 }}>AVAILABLE RIDES · NOW</div>
                {RIDES.slice(0, 3).map(r => (
                  <div key={r.id} style={{ background: "#ffffff0f", borderRadius: 12, padding: "10px 12px", marginBottom: 8, display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: r.id % 2 === 0 ? COLORS.orange : COLORS.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>{r.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>{r.from} → {r.to}</div>
                      <div style={{ fontSize: 11, color: COLORS.muted }}>{r.time} · ₹{r.price}</div>
                    </div>
                    <div style={{ fontSize: 11, background: COLORS.green + "22", color: COLORS.green, padding: "3px 8px", borderRadius: 8, fontWeight: 600 }}>₹{r.price}</div>
                  </div>
                ))}
              </div>
              <Btn onClick={onEnter} style={{ width: "100%", borderRadius: 14, textAlign: "center" }}>Book Now →</Btn>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: "80px 5%", background: COLORS.card }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: COLORS.navy }}>Built for student life</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 24 }}>
            {features.map(f => (
              <div key={f.title} style={{ padding: "28px 24px", border: `1.5px solid ${COLORS.border}`, borderRadius: 20, background: COLORS.bg, transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.green; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "none"; }}>
                <div style={{ fontSize: 32, marginBottom: 14 }}>{f.icon}</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 17, color: COLORS.navy, marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 14, color: COLORS.muted, lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div style={{ padding: "80px 5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: COLORS.navy }}>How it works</h2>
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
            {steps.map(s => (
              <div key={s.n} style={{ flex: "1 1 260px", maxWidth: 320, textAlign: "center", padding: "32px 24px" }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 56, fontWeight: 800, color: COLORS.green + "33", marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 19, color: COLORS.navy, marginBottom: 10 }}>{s.title}</div>
                <div style={{ fontSize: 14, color: COLORS.muted, lineHeight: 1.7 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Us */}
      <div style={{ background: COLORS.card, padding: "80px 5%" }} id="contact">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: COLORS.navy }}>Get in Touch</h2>
            <p style={{ color: COLORS.muted, fontSize: 16, marginTop: 10 }}>Have a question or want to partner with us? We'd love to hear from you.</p>
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
            {CONTACTS.map(c => (
              <a key={c.value} href={c.href} target="_blank" rel="noopener noreferrer"
                style={{ flex: "1 1 220px", maxWidth: 260, background: COLORS.bg, borderRadius: 20, padding: "28px 24px", textAlign: "center", border: `1.5px solid ${COLORS.border}`, textDecoration: "none", transition: "all 0.2s", display: "block" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.color; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 8px 30px ${c.color}22`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ width: 54, height: 54, borderRadius: "50%", background: c.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 14px" }}>{c.icon}</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: COLORS.navy, marginBottom: 6 }}>{c.label}</div>
                <div style={{ fontSize: 13, color: c.color, fontWeight: 600, wordBreak: "break-all" }}>{c.value}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: COLORS.navy, padding: "80px 5%", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#fff", marginBottom: 20 }}>Ready to ride smarter?</h2>
        <p style={{ color: COLORS.muted, fontSize: 16, marginBottom: 36 }}>Join 5,000+ students already saving money on their daily commute.</p>
        <Btn onClick={onEnter} style={{ fontSize: 17, padding: "18px 40px", borderRadius: 16 }}>Create Your Account →</Btn>
      </div>

      <div style={{ textAlign: "center", padding: "24px", fontSize: 13, color: COLORS.muted, borderTop: `1px solid ${COLORS.border}` }}>
        © 2025 RideJunto · Built for students, by students ·{" "}
        <a href="mailto:abhayshukla95356@gmail.com" style={{ color: COLORS.green, textDecoration: "none" }}>Contact Us</a>
      </div>
    </div>
  );
}
