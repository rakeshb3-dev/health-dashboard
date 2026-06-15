import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { ws } from "../styles/widgetStyles";
import { WIDGET_TYPES } from "../constants/widgetTypes";
import VitalsWidget from "./widgets/VitalsWidget";
import LabsWidget from "./widgets/LabsWidget";
import BMIWidget from "./widgets/BMIWidget";
import MedicationsWidget from "./widgets/MedicationsWidget";
import NotesWidget from "./widgets/NotesWidget";
import SymptomsWidget from "./widgets/SymptomsWidget";
import SleepWidget from "./widgets/SleepWidget";

export default function Widget({ widget, onUpdate, onRemove, onRename }) {
  const t    = useTheme();
  const s    = ws(t);
  const type = WIDGET_TYPES[widget.type];
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft,   setTitleDraft]   = useState(widget.title);

  const commitTitle = () => { onRename(titleDraft || widget.title); setEditingTitle(false); };

  const renderBody = () => {
    const props = { data: widget.data, onUpdate: (patch) => onUpdate({ ...widget.data, ...patch }) };
    switch (widget.type) {
      case "vitals":      return <VitalsWidget {...props} />;
      case "labs":        return <LabsWidget {...props} />;
      case "bmi":         return <BMIWidget {...props} />;
      case "medications": return <MedicationsWidget {...props} />;
      case "notes":       return <NotesWidget {...props} />;
      case "symptoms":    return <SymptomsWidget {...props} />;
      case "sleep":       return <SleepWidget {...props} />;
      default:            return <div style={{ color: t.textMuted }}>Unknown widget type.</div>;
    }
  };

  return (
    <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 10, overflow: "hidden", boxShadow: t.isDark ? "none" : "0 1px 4px rgba(0,0,0,0.07)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderBottom: `1px solid ${t.border}`, background: t.cardHeader }}>
        <span style={{ fontSize: 16, color: type.color }}>{type.icon}</span>
        {editingTitle ? (
          <input
            style={{ ...s.miniInput, flex: 1, fontSize: 13, fontWeight: 700, padding: "3px 8px" }}
            value={titleDraft}
            onChange={e => setTitleDraft(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={e => e.key === "Enter" && commitTitle()}
            autoFocus
          />
        ) : (
          <span
            style={{ flex: 1, fontWeight: 700, fontSize: 13, color: t.text, cursor: "text", userSelect: "none" }}
            onDoubleClick={() => setEditingTitle(true)}
            title="Double-click to rename"
          >
            {widget.title}
          </span>
        )}
        <span style={{ fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: type.color, background: type.color + "18", padding: "2px 7px", borderRadius: 3 }}>
          {type.label}
        </span>
        <button style={s.removeBtn} onClick={onRemove} title="Remove widget">✕</button>
      </div>
      <div style={{ padding: 16 }}>{renderBody()}</div>
    </div>
  );
}
