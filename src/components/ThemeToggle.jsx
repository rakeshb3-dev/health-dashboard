import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle({ isDark, onToggle }) {
  const t = useTheme();
  return (
    <button
      onClick={onToggle}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        background: t.metricBox,
        border: `1px solid ${t.border}`,
        borderRadius: 20,
        color: t.textSec,
        fontFamily: "inherit",
        fontSize: 11,
        letterSpacing: "0.05em",
        padding: "6px 14px",
        cursor: "pointer",
        transition: "all 0.2s",
      }}
    >
      <span style={{ fontSize: 14 }}>{isDark ? "☀" : "☾"}</span>
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
