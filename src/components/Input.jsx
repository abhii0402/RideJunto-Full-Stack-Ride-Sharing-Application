import { COLORS } from '../constants';

export default function Input({ label, placeholder, value, onChange, type = "text", icon }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 6 }}>{label}</div>}
      <div style={{ position: "relative" }}>
        {icon && (
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>
            {icon}
          </span>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          style={{
            width: "100%", padding: icon ? "12px 14px 12px 38px" : "12px 14px",
            border: `1.5px solid ${COLORS.border}`, borderRadius: 10,
            fontSize: 14, color: COLORS.navy, background: "#fff", outline: "none", transition: "border 0.2s"
          }}
          onFocus={e => e.target.style.border = `1.5px solid ${COLORS.green}`}
          onBlur={e => e.target.style.border = `1.5px solid ${COLORS.border}`}
        />
      </div>
    </div>
  );
}
