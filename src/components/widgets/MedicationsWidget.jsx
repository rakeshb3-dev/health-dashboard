import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { ws } from "../../styles/widgetStyles";
import { today, fmtDate } from "../../utils/dateHelpers";
import { genId } from "../../utils/idGen";

export default function MedicationsWidget({ data, onUpdate }) {
  const t = useTheme();
  const s = ws(t);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({ name: "", dose: "", freq: "" });

  const addMed       = () => {
    if (!form.name) return;
    onUpdate({ meds: [...data.meds, { id: genId(), ...form, status: "active", start: today() }] });
    setForm({ name: "", dose: "", freq: "" });
    setShowAdd(false);
  };
  const toggleStatus = (id) => onUpdate({ meds: data.meds.map(m => m.id === id ? { ...m, status: m.status === "active" ? "discontinued" : "active" } : m) });
  const remove       = (id) => onUpdate({ meds: data.meds.filter(m => m.id !== id) });

  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {data.meds.map(m => (
          <div key={m.id} style={{ background: t.metricBox, borderRadius: 6, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, opacity: m.status === "discontinued" ? 0.4 : 1, transition: "opacity 0.2s" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: m.status === "active" ? "#4ade80" : t.textMuted, flexShrink: 0, cursor: "pointer" }} onClick={() => toggleStatus(m.id)} title="Click to toggle" />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: t.text, fontSize: 13 }}>{m.name}</div>
              <div style={{ fontSize: 11, color: t.textSec, marginTop: 2 }}>
                {m.dose} · {m.freq}
                {m.start && <span style={{ marginLeft: 8, color: t.textMuted }}>since {fmtDate(m.start)}</span>}
              </div>
            </div>
            <span style={{ fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: m.status === "active" ? "#4ade80" : t.textMuted, background: m.status === "active" ? "rgba(74,222,128,0.12)" : t.border + "40", padding: "2px 7px", borderRadius: 3 }}>
              {m.status}
            </span>
            <button style={s.removeBtn} onClick={() => remove(m.id)}>✕</button>
          </div>
        ))}
        {data.meds.length === 0 && <div style={{ color: t.textDim, fontSize: 12, padding: "16px 0" }}>No medications logged.</div>}
      </div>
      {!showAdd ? (
        <button style={{ ...s.logBtn, marginTop: 12 }} onClick={() => setShowAdd(true)}>+ Add Medication</button>
      ) : (
        <div style={{ ...s.formBox, marginTop: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 8, marginBottom: 10 }}>
            {[
              { key: "name", label: "Medication", ph: "Metformin" },
              { key: "dose", label: "Dose",       ph: "500 mg" },
              { key: "freq", label: "Frequency",  ph: "Twice daily" },
            ].map(f => (
              <div key={f.key}>
                <label style={s.miniLabel}>{f.label}</label>
                <input style={s.miniInput} placeholder={f.ph} value={form[f.key]} onChange={e => setForm(ff => ({ ...ff, [f.key]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={s.saveBtn} onClick={addMed}>Save</button>
            <button style={s.cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
