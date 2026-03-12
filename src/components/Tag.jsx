import { COLORS } from '../constants';

export default function Tag({ children, color = COLORS.green }) {
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 20,
      background: color + "18", color, border: `1px solid ${color}33`, whiteSpace: "nowrap"
    }}>
      {children}
    </span>
  );
}
