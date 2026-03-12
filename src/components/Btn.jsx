import { COLORS } from '../constants';

export default function Btn({ children, onClick, variant = "primary", style: sx = {}, small = false }) {
  const base = {
    borderRadius: 12, fontWeight: 600, border: "none", transition: "all 0.18s",
    padding: small ? "8px 16px" : "14px 24px",
    fontSize: small ? 13 : 15,
    cursor: "pointer",
  };
  const variants = {
    primary: { background: COLORS.green, color: "#fff" },
    secondary: { background: COLORS.navy, color: "#fff" },
    ghost: { background: "transparent", color: COLORS.navy, border: `1.5px solid ${COLORS.border}` },
    danger: { background: COLORS.orange + "15", color: COLORS.orange, border: `1px solid ${COLORS.orange}44` },
  };
  return (
    <button
      onClick={onClick}
      style={{ ...base, ...variants[variant], ...sx }}
      onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "none"; }}
    >
      {children}
    </button>
  );
}
