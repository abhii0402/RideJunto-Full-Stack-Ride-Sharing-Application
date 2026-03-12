import { COLORS } from '../constants';

export default function Avatar({ initials, size = 38, bg = COLORS.green }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontWeight: 700, color: "#fff", flexShrink: 0
    }}>
      {initials}
    </div>
  );
}
