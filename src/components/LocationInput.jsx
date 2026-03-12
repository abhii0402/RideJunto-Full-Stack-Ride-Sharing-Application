import { useState, useRef, useEffect } from "react";
import { COLORS } from "../constants";

const PLACES = [

  // ── NOIDA Private Colleges ──────────────────────────────────────────────────
  "Amity University Noida, Sector 125",
  "Amity Law School Noida",
  "Amity Business School Noida",
  "Amity School of Engineering Noida",
  "Sharda University, Greater Noida",
  "Galgotias University, Greater Noida",
  "Galgotias College of Engineering, Greater Noida",
  "GL Bajaj Institute of Technology, Greater Noida",
  "GNIOT - Greater Noida Institute of Technology",
  "KIET Group of Institutions, Ghaziabad",
  "Jaypee Institute of Information Technology, Noida Sector 62",
  "Jaypee Business School Noida",
  "Bennett University, Greater Noida",
  "Noida International University, Greater Noida",
  "Shiv Nadar University, Greater Noida",
  "Shiv Nadar University Gate 1",
  "Shiv Nadar University Gate 2",
  "GD Goenka University, Gurgaon",
  "Mangalmay Institute of Management, Greater Noida",
  "IMS Noida - Institute of Management Studies",
  "Lloyd Law College, Greater Noida",
  "Lloyd Business School, Greater Noida",
  "IILM University, Greater Noida",
  "IILM College of Engineering, Greater Noida",
  "Lingaya's Vidyapeeth, Faridabad",
  "Subharti University Noida Campus",
  "Invertis University, Bareilly (Noida Campus)",
  "Maharishi Dayanand University Noida Study Centre",
  "Symbiosis International University Noida Campus",
  "Asian Business School, Noida Sector 125",
  "Birla Institute of Management Technology (BIMTECH), Greater Noida",
  "FORE School of Management Noida Campus",
  "IMT Ghaziabad - Institute of Management Technology",
  "Accurate Institute of Management & Technology, Greater Noida",
  "G.L. Bajaj Group of Institutions Mathura Road Greater Noida",
  "Delhi Technical Campus, Greater Noida",
  "KCC Institute of Technology, Greater Noida",
  "Raj Kumar Goel Institute of Technology, Ghaziabad",
  "HMR Institute of Technology, Hamidpur Delhi",
  "Maharaja Agrasen Institute of Technology, Rohini",
  "Galaxy Global Group of Institutions Noida",
  "Babu Banarasi Das University Lucknow (Noida Campus)",
  "Swami Vivekanand Institute of Engineering, Meerut (Near Noida)",
  "Quantum University Roorkee (Noida Campus)",
  "SRM Institute of Science and Technology Ghaziabad",
  "Teerthanker Mahaveer University Moradabad (Noida Study Centre)",
  "Indraprastha Institute of Technology Noida",
  "Delhi Institute of Advanced Studies, Rohini",
  "Northern India Engineering College, Lucknow Road Delhi",
  "Ideal Institute of Technology, Ghaziabad",
  "Krishana Institute of Engineering and Technology, Ghaziabad",
  "Raj Kumar Goel Institute of Technology for Women, Ghaziabad",
  "Sachdeva Institute of Technology, Mathura Road",
  "Noida College of Engineering, Greater Noida",
  "Dronacharya College of Engineering, Gurgaon",
  "Skyline University College Noida",
  "GNIOT MBA Institute Greater Noida",
  "Institute of Management Education, Ghaziabad",
  "Hi-Tech Institute of Engineering, Ghaziabad",
  "Vidya College of Engineering, Meerut",
  "P.R. Pote College of Engineering, Amravati Noida Campus",
  "Delhi Technical University (DTU) Rohini Campus",
  "Indira Gandhi Delhi Technical University for Women (IGDTUW)",
  "Netaji Subhas University of Technology (NSUT) East Campus",

  // ── GREATER NOIDA Private Colleges ──────────────────────────────────────────
  "Greater Noida Institute of Technology (GNIOT)",
  "Institute of Technology and Science (ITS), Greater Noida",
  "School of Management Sciences, Greater Noida",
  "Gautam Buddha University, Greater Noida",
  "Gautam Buddha University Gate 1",
  "Gautam Buddha University Gate 2",
  "Galgotias University Gate 1, Greater Noida",
  "Galgotias University Gate 2, Greater Noida",
  "Sharda University Gate 1, Greater Noida",
  "Sharda University Gate 2, Greater Noida",
  "Bennett University Gate, Greater Noida",
  "Lloyd Institute of Engineering, Greater Noida",
  "RKGIT - Raj Kumar Goel Institute, Greater Noida",
  "Skyline Business School, Greater Noida",
  "Paramount Institute of Management, Greater Noida",
  "Sanskriti University, Mathura (Near Greater Noida)",
  "Apex Group of Institutions, Greater Noida",
  "Bhagwant University Extension Centre, Greater Noida",
  "NIU - Noida International University Campus",
  "Echelon Institute of Technology, Faridabad",
  "Bharat Institute of Technology, Meerut",
  "IIMT College of Engineering, Greater Noida",
  "IIMT College of Medical Sciences, Greater Noida",
  "Maharishi Institute of Management, Noida",

  // ── DELHI Private Colleges (All Areas) ──────────────────────────────────────
  // South Delhi
  "Amity University Delhi Campus, Saket",
  "Jamia Hamdard University, Hamdard Nagar",
  "Jamia Millia Islamia, Jamia Nagar",
  "Jamia Millia Islamia Gate 1, Okhla",
  "Jamia Millia Islamia Gate 7 (Main Gate)",
  "Indraprastha University, Dwarka Sector 16C",
  "IP University Campus Dwarka Gate",
  "Vivekananda Institute of Professional Studies, Pitampura",
  "Rukmini Devi Institute of Advanced Studies, Rohini",
  "Banarsidas Chandiwala Institute of Hotel Management, Kalkaji",
  "Banarsidas Chandiwala Institute, Chandiwala Estate",
  "Institute of Management and Technology, Delhi",
  "New Delhi Institute of Management, Bahapur",
  "Tecnia Institute of Advanced Studies, Rohini",
  "Fairfield Institute of Management & Technology, Delhi",
  "Jagan Institute of Management Studies, Rohini",
  "Jims Engineering Management Technical Campus, Greater Noida",
  "JIMS Rohini, Delhi",
  "Maharaja Agrasen Institute of Management Studies, Pitampura",
  "Bhagini Nivedita College, Kair Delhi",
  "Shyam Lal College, Shahdara",
  "Ramjas College, North Campus",
  "Dyal Singh College, Lodhi Road",
  "Daulat Ram College, North Campus",
  "Motilal Nehru College, Benito Juarez Marg",
  "Maitreyi College, Chanakyapuri",
  "Jesus and Mary College, Chanakyapuri",
  "Sri Venkateswara College, Dhaula Kuan",
  "Aryabhatta College, Benito Juarez Marg",
  "Institute of Home Economics, Hauz Khas",
  "Kalindi College, East Patel Nagar",
  "Kamala Nehru College, August Kranti Marg",
  "Miranda House, North Campus",
  "Lady Shri Ram College, Lajpat Nagar",
  "Gargi College, Siri Fort",
  "Indira Gandhi Institute of Physical Education, Delhi",
  "Lakshmibai National Institute of Physical Education Delhi Campus",
  "Army Institute of Law Delhi",
  "Army Institute of Management Delhi",
  "Guru Gobind Singh Indraprastha University Main Campus Dwarka",
  // West / Central Delhi
  "Delhi College of Arts and Commerce, Netaji Nagar",
  "Bharati Vidyapeeth College of Engineering, Paschim Vihar",
  "Bharati Vidyapeeth's College of Engineering Delhi",
  "Trinity Institute of Professional Studies, Dwarka",
  "Trinity Institute of Innovations in Professional Studies, Dwarka",
  "Vivekananda School of Business Studies, Vivek Vihar",
  "Delhi School of Communication, Saket",
  "Pearl Academy, Naraina",
  "National Institute of Fashion Technology (NIFT) Delhi, Hauz Khas",
  "National Institute of Design Delhi (NID)",
  "Symbiosis Law School Delhi, Noida",
  "Asian Pacific Institute of Management, Jasola",
  "International Management Institute (IMI) Delhi, B-10 Qutab",
  "Management Development Institute (MDI) Gurgaon",
  "Great Lakes Institute of Management, Gurgaon",
  "SP Jain Institute of Management Delhi Campus",
  // North / East Delhi
  "Northern India Engineering College, FC-26 Shastri Park",
  "Delhi Institute of Technology & Management, Bahalgarh",
  "Maharaja Surajmal Institute, Janakpuri",
  "Maharaja Surajmal Institute of Technology, Janakpuri C4",
  "G.B. Pant Engineering College, Okhla",
  "Delhi College of Engineering (DTU North Campus)",
  "Indira Gandhi Institute of Technology, Kashmere Gate",
  "Ch. Brahm Prakash Government Engineering College, Jaffarpur",
  "G.D. Goenka Public School (HQ), Vasant Kunj",
  "Lal Bahadur Shastri Institute of Management, Dwarka",
  "Institute of Management Studies (IMS), Noida",

  // ── GURGAON / FARIDABAD Private Colleges ────────────────────────────────────
  "Amity University Gurgaon Campus",
  "Ansal University, Gurgaon Sector 55",
  "K.R. Mangalam University, Gurgaon Sector 56",
  "SGT University, Gurugram",
  "Manav Rachna International Institute, Faridabad",
  "Manav Rachna University, Faridabad",
  "Amity University Manesar Campus",
  "NIIT University Gurugram",
  "Lingaya's University Faridabad",
  "J.C. Bose University of Science & Technology, Faridabad",
  "Maharishi Markandeshwar University Gurgaon Campus",
  "DPS World School Gurgaon Campus",
  "GD Goenka University Sohna Road, Gurgaon",
  "World University of Design, Sonipat",
  "O.P. Jindal Global University, Sonipat",
  "Ashoka University, Sonipat",

  // ── GHAZIABAD Private Colleges ───────────────────────────────────────────────
  "KIET Group of Institutions Ghaziabad, NH-58",
  "Ajay Kumar Garg Engineering College, Ghaziabad",
  "ABES Engineering College, Ghaziabad",
  "ABES Institute of Technology, Ghaziabad",
  "Inderprastha Engineering College, Ghaziabad",
  "RD Engineering College, Ghaziabad",
  "Mohan Babu University Ghaziabad Campus",
  "GNIT Girls Institute of Technology, Greater Noida",
  "Hindustan Institute of Technology, Mathura Road Ghaziabad",
  "IMS Engineering College, Ghaziabad",
  "Swami Keshvanand Institute of Technology, Jaipur (Gzb Campus)",
  "International Institute of Management Studies (IIMS), Pune NCR",
  "Dev Bhoomi Uttarakhand University Ghaziabad Campus",
  "Shobhit Institute of Engineering, Meerut (Gzb Campus)",
  "MMH College, Ghaziabad",
  "DAV PG College, Ghaziabad",
  "DPG Degree College, Gurgaon",
  "Synergy Institute of Engineering & Technology, Ghaziabad",

  // ── NOIDA / GREATER NOIDA Key Landmarks & Areas ──────────────────────────────
  "Sector 62 Noida", "Sector 63 Noida", "Sector 18 Noida",
  "Sector 15 Noida Metro", "Sector 16 Noida", "Sector 137 Noida",
  "Sector 142 Noida", "Sector 143 Noida", "Sector 125 Noida (Amity)",
  "Sector 128 Noida", "Sector 50 Noida", "Sector 51 Noida",
  "Botanical Garden Metro", "Noida City Centre Metro",
  "Noida Sector 52 Metro", "Aqua Line Noida Metro",
  "Pari Chowk, Greater Noida", "Alpha 1 Greater Noida",
  "Alpha 2 Greater Noida", "Beta 1 Greater Noida",
  "Beta 2 Greater Noida", "Delta 1 Greater Noida",
  "Gamma 1 Greater Noida", "Knowledge Park 1 Greater Noida",
  "Knowledge Park 2 Greater Noida", "Knowledge Park 3 Greater Noida",
  "Knowledge Park 4 Greater Noida", "Knowledge Park 5 Greater Noida",
  "Surajpur Greater Noida", "Kasna Greater Noida",
  "Noida Extension (Greater Noida West)",
  "Gaur City Greater Noida West",
  "Crossings Republik Ghaziabad",
  "Vaishali Ghaziabad", "Indirapuram Ghaziabad",
  "Rajnagar Extension Ghaziabad",
  "Raj Nagar Ghaziabad",
  "Kaushambi Ghaziabad",

  // ── DELHI KEY LANDMARKS & TRANSIT ────────────────────────────────────────────
  "Connaught Place", "Karol Bagh", "Lajpat Nagar", "Hauz Khas",
  "Saket", "Dwarka", "Rohini", "Pitampura", "Janakpuri",
  "Rajouri Garden", "Paschim Vihar", "Uttam Nagar",
  "Okhla", "Jasola", "Badarpur", "Shahdara",
  "Laxmi Nagar", "Mayur Vihar Phase 1", "Mayur Vihar Phase 2",
  "Preet Vihar", "Nirman Vihar", "Vivek Vihar",
  "Nehru Place", "Kalkaji", "Govindpuri", "Tughlakabad",
  "Rajiv Chowk Metro Station", "Kashmere Gate Metro",
  "New Delhi Railway Station", "Hazrat Nizamuddin Railway Station",
  "Anand Vihar ISBT", "Kashmere Gate ISBT",
  "Sarai Kale Khan Bus Terminal",
  "Indira Gandhi International Airport T1",
  "Indira Gandhi International Airport T2",
  "Indira Gandhi International Airport T3",
  "Botanical Garden Metro Noida",
  "Sector 18 Noida Metro", "Noida Electronic City Metro",
  "Greater Noida West Metro (Aqua Line)",
  "Depot Station Greater Noida",

  // ── COMMON CAMPUS BUILDINGS (generic) ────────────────────────────────────────
  "Hostel Block A", "Hostel Block B", "Hostel Block C", "Hostel Block D",
  "Boys Hostel", "Girls Hostel", "PG Hostel", "Faculty Quarters",
  "Main Library", "Central Library", "Campus Library",
  "Admin Block", "Academic Block", "Science Block", "Engineering Block",
  "Central Cafeteria", "Campus Cafeteria", "Food Court", "Student Union",
  "Sports Complex", "Main Gate", "Back Gate", "Side Gate",
];

function getDistanceScore(query, place) {
  const q = query.toLowerCase();
  const p = place.toLowerCase();
  if (p.startsWith(q)) return 3;
  if (p.includes(q)) return 2;
  const words = q.split(" ");
  if (words.every(w => p.includes(w))) return 1;
  return 0;
}

export default function LocationInput({ label, placeholder, value, onChange, icon = "📍", showDetect = false }) {
  const [suggestions, setSuggestions] = useState([]);
  const [detecting, setDetecting] = useState(false);
  const [focused, setFocused] = useState(false);
  const [detectedCity, setDetectedCity] = useState(null);
  const wrapRef = useRef();

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setSuggestions([]);
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleChange = (val) => {
    onChange(val);
    if (val.length < 2) { setSuggestions([]); return; }
    const scored = PLACES
      .map(p => ({ place: p, score: getDistanceScore(val, p) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(x => x.place);
    setSuggestions(scored);
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          // Use reverse geocoding via open API (no key needed)
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await res.json();
          const addr = data.address;
          const place =
            addr.amenity ||
            addr.building ||
            addr.road ||
            addr.neighbourhood ||
            addr.suburb ||
            addr.city_district ||
            addr.city ||
            addr.town ||
            "Current Location";
          const city = addr.city || addr.town || addr.state_district || "";
          const fullLabel = city ? `${place}, ${city}` : place;
          onChange(fullLabel);
          setDetectedCity(fullLabel);
          setSuggestions([]);
        } catch {
          onChange(`📍 ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        }
        setDetecting(false);
      },
      (err) => {
        setDetecting(false);
        if (err.code === 1) alert("Location permission denied. Please allow location access in your browser.");
        else alert("Unable to detect location. Please type manually.");
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  return (
    <div ref={wrapRef} style={{ marginBottom: 14, position: "relative" }}>
      {label && (
        <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 6 }}>{label}</div>
      )}

      <div style={{ position: "relative" }}>
        {/* Icon */}
        <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 15, zIndex: 1 }}>
          {detecting ? "⏳" : icon}
        </span>

        {/* Input */}
        <input
          type="text"
          placeholder={detecting ? "Detecting your location..." : placeholder}
          value={value}
          onChange={e => handleChange(e.target.value)}
          onFocus={() => { setFocused(true); if (value.length >= 2) handleChange(value); }}
          style={{
            width: "100%",
            padding: showDetect ? "12px 44px 12px 36px" : "12px 14px 12px 36px",
            border: `1.5px solid ${focused ? COLORS.green : COLORS.border}`,
            borderRadius: suggestions.length > 0 ? "10px 10px 0 0" : 10,
            fontSize: 14, color: COLORS.navy, background: "#fff",
            outline: "none", transition: "border 0.2s",
          }}
        />

        {/* GPS detect button */}
        {showDetect && (
          <button
            onClick={detectLocation}
            title="Detect my location"
            style={{
              position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)",
              width: 32, height: 32, borderRadius: 8, border: "none",
              background: detecting ? COLORS.green + "22" : COLORS.bg,
              cursor: "pointer", fontSize: 16, display: "flex",
              alignItems: "center", justifyContent: "center",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = COLORS.green + "22"}
            onMouseLeave={e => { if (!detecting) e.currentTarget.style.background = COLORS.bg; }}
          >
            {detecting ? (
              <span style={{ display: "inline-block", animation: "spin 1s linear infinite" }}>🔄</span>
            ) : "🎯"}
          </button>
        )}
      </div>

      {/* Detected badge */}
      {detectedCity && value === detectedCity && (
        <div style={{ fontSize: 11, color: COLORS.green, fontWeight: 600, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
          <span>✓</span> Location detected automatically
        </div>
      )}

      {/* Suggestions dropdown */}
      {suggestions.length > 0 && focused && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0, zIndex: 999,
          background: "#fff", border: `1.5px solid ${COLORS.green}`,
          borderTop: "none", borderRadius: "0 0 10px 10px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)", overflow: "hidden",
        }}>
          {suggestions.map((s, i) => (
            <div
              key={s}
              onMouseDown={() => { onChange(s); setSuggestions([]); setFocused(false); setDetectedCity(null); }}
              style={{
                padding: "10px 14px", fontSize: 13, color: COLORS.navy, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 10,
                borderBottom: i < suggestions.length - 1 ? `1px solid ${COLORS.border}` : "none",
                background: "#fff", transition: "background 0.1s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = COLORS.bg}
              onMouseLeave={e => e.currentTarget.style.background = "#fff"}
            >
              <span style={{ fontSize: 14, flexShrink: 0 }}>📍</span>
              <span style={{ flex: 1 }}>{s}</span>
            </div>
          ))}
          <div style={{ padding: "8px 14px", fontSize: 11, color: COLORS.muted, borderTop: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 6 }}>
            <span>🔍</span> Type more to refine · 🎯 Use detect button for GPS
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
