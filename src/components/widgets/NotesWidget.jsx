import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { ws } from "../../styles/widgetStyles";

export default function NotesWidget({ data, onUpdate }) {
  const t = useTheme();
  const s = ws(t);
  const [text,  setText]  = useState(data.note || "");
  const [saved, setSaved] = useState(true);

  const save = () => { onUpdate({ note: text, updatedAt: new Date().toISOString() }); setSaved(true); };

  return (
    <div>
      <textarea
        style={{ width: "100%", background: t.metricBox, border: `1px solid ${t.border}`, borderRadius: 6, color: t.textInput, fontFamily: "inherit", fontSize: 12, padding: "12px", resize: "vertical", minHeight: 140, outline: "none", boxSizing: "border-box", lineHeight: 1.7 }}
        placeholder="Enter clinical notes, observations, follow-up reminders…"
        value={text}
        onChange={e => { setText(e.target.value); setSaved(false); }}
      />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
        <span style={{ fontSize: 10, color: t.textDim }}>
          {data.updatedAt ? `Last saved: ${new Date(data.updatedAt).toLocaleString()}` : "Unsaved"}
        </span>
        <button style={{ ...s.saveBtn, opacity: saved ? 0.35 : 1, cursor: saved ? "default" : "pointer" }} onClick={save} disabled={saved}>
          {saved ? "Saved" : "Save Notes"}
        </button>
      </div>
    </div>
  );
}
