import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { WIDGET_TYPES, WIDGET_DEFAULT_DATA } from "../constants/widgetTypes";
import { genId } from "../utils/idGen";

export default function AddWidgetModal({ onAdd, onClose }) {
  const t = useTheme();
  const [selected, setSelected] = useState(null);
  const [title,    setTitle]    = useState("");

  const handleSelect = (type) => { setSelected(type); setTitle(WIDGET_TYPES[type].label); };

  const create = () => {
    if (!selected) return;
    onAdd({ id: genId(), type: selected, title: title || WIDGET_TYPES[selected].label, data: { ...WIDGET_DEFAULT_DATA[selected] } });
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }} onClick={onClose}>
      <div style={{ background: t.card, border: `1px solid ${t.borderModal}`, borderRadius: 10, padding: 24, width: "100%", maxWidth: 560 }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: t.text }}>Add Widget</span>
          <button style={{ background: "none", border: "none", color: t.textMuted, cursor: "pointer", fontSize: 16, fontFamily: "inherit", padding: 4 }} onClick={onClose}>✕</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10, marginBottom: 20 }}>
          {Object.entries(WIDGET_TYPES).map(([type, info]) => (
            <div
              key={type}
              style={{ background: selected === type ? info.color + "15" : t.input, border: `1px solid ${selected === type ? info.color + "70" : t.border}`, borderRadius: 8, padding: "12px 14px", cursor: "pointer", transition: "all 0.15s" }}
              onClick={() => handleSelect(type)}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 18, color: info.color }}>{info.icon}</span>
                <span style={{ fontWeight: 700, fontSize: 13, color: t.text }}>{info.label}</span>
              </div>
              <div style={{ fontSize: 11, color: t.textSec, lineHeight: 1.4 }}>{info.desc}</div>
            </div>
          ))}
        </div>
        {selected && (
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: t.textMuted, marginBottom: 6 }}>Widget Title</label>
            <input
              style={{ width: "100%", background: t.input, border: `1px solid ${t.border}`, borderRadius: 6, color: t.textInput, fontFamily: "inherit", fontSize: 13, padding: "10px 12px", outline: "none", boxSizing: "border-box" }}
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Custom name for this widget"
            />
          </div>
        )}
        <button
          style={{ width: "100%", border: "none", borderRadius: 6, fontFamily: "inherit", fontSize: 13, fontWeight: 700, letterSpacing: "0.05em", padding: "12px", background: selected ? WIDGET_TYPES[selected].color : t.border, color: selected ? (t.isDark ? "#0a0c10" : "#fff") : t.textMuted, cursor: selected ? "pointer" : "not-allowed" }}
          onClick={create}
          disabled={!selected}
        >
          Add Widget
        </button>
      </div>
    </div>
  );
}
