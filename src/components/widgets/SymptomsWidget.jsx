import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { ws } from "../../styles/widgetStyles";
import { today } from "../../utils/dateHelpers";
import { genId } from "../../utils/idGen";

export default function SymptomsWidget({ data, onUpdate }) {
  const t = useTheme();
  const s = ws(t);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({ symptom: "", severity: "5", notes: "" });

  const addSymptom = () => {
    if (!form.symptom) return;
    onUpdate({ symptoms: [...(data.symptoms || []), { id: genId(), symptom: form.symptom, severity: +form.severity, notes: form.notes, date: today() }] });
    setForm({ symptom: "", severity: "5", notes: "" });
    setShowAdd(false);
  };
  const remove   = (id) => onUpdate({ symptoms: (data.symptoms || []).filter(sym => sym.id !== id) });
  const sevColor = (sv) => sv <= 3 ? "#4ade80" : sv <= 6 ? "#f59e0b" : "#f87171";

  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
        {(data.symptoms || []).map(sym => (
          <div key={sym.id} style={{ background: t.metricBox, borderRadius: 6, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 4, background: sevColor(sym.severity) + "22", color: sevColor(sym.severity), fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{sym.severity}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: t.text, fontSize: 13 }}>{sym.symptom}</div>
              {sym.notes && <div style={{ fontSize: 11, color: t.textSec, marginTop: 1 }}>{sym.notes}</div>}
              <div style={{ fontSize: 10, color: t.textMuted, marginTop: 2 }}>{sym.date}</div>
            </div>
            <button style={s.removeBtn} onClick={() => remove(sym.id)}>✕</button>
          </div>
        ))}
        {!(data.symptoms?.length) && <div style={{ color: t.textDim, fontSize: 12, padding: "8px 0" }}>No symptoms logged.</div>}
      </div>
      {!showAdd ? (
        <button style={s.logBtn} onClick={() => setShowAdd(true)}>+ Log Symptom</button>
      ) : (
        <div style={s.formBox}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 8, marginBottom: 8 }}>
            <div>
              <label style={s.miniLabel}>Symptom</label>
              <input style={s.miniInput} placeholder="e.g. Headache" value={form.symptom} onChange={e => setForm(f => ({ ...f, symptom: e.target.value }))} />
            </div>
            <div>
              <label style={s.miniLabel}>Severity (1–10)</label>
              <input style={s.miniInput} type="number" min="1" max="10" value={form.severity} onChange={e => setForm(f => ({ ...f, severity: e.target.value }))} />
            </div>
          </div>
          <div style={{ marginBottom: 10 }}>
            <label style={s.miniLabel}>Notes (optional)</label>
            <input style={s.miniInput} placeholder="Additional context…" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={s.saveBtn} onClick={addSymptom}>Save</button>
            <button style={s.cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
