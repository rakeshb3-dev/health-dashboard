import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { ws } from "../../styles/widgetStyles";
import { today, fmtDate } from "../../utils/dateHelpers";
import { labStatus } from "../../utils/healthCalcs";
import { genId } from "../../utils/idGen";

export default function LabsWidget({ data, onUpdate }) {
  const t = useTheme();
  const s = ws(t);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({ name: "", value: "", unit: "", refLow: "", refHigh: "" });

  const addResult = () => {
    if (!form.name || !form.value) return;
    onUpdate({ results: [...data.results, { id: genId(), name: form.name, value: +form.value, unit: form.unit, refLow: +form.refLow || 0, refHigh: +form.refHigh || 9999, date: today() }] });
    setForm({ name: "", value: "", unit: "", refLow: "", refHigh: "" });
    setShowAdd(false);
  };

  const remove = (id) => onUpdate({ results: data.results.filter(r => r.id !== id) });

  return (
    <div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>{["Test", "Result", "Ref Range", "Date", ""].map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {data.results.map(r => {
              const { label, color } = labStatus(r.value, r.refLow, r.refHigh);
              return (
                <tr key={r.id}>
                  <td style={s.td}>{r.name}</td>
                  <td style={s.td}>
                    <span style={{ color, fontWeight: 600 }}>{r.value}</span>
                    <span style={{ color: t.textMuted, fontSize: 10, marginLeft: 4 }}>{r.unit}</span>
                    <span style={{ ...s.badge, background: color + "22", color }}>{label}</span>
                  </td>
                  <td style={{ ...s.td, color: t.textMuted, fontSize: 10 }}>{r.refLow} – {r.refHigh >= 9999 ? "∞" : r.refHigh} {r.unit}</td>
                  <td style={{ ...s.td, color: t.textMuted, fontSize: 10 }}>{fmtDate(r.date)}</td>
                  <td style={s.td}><button style={s.removeBtn} onClick={() => remove(r.id)}>✕</button></td>
                </tr>
              );
            })}
            {data.results.length === 0 && (
              <tr><td colSpan={5} style={{ ...s.td, color: t.textDim, textAlign: "center", padding: "20px 0" }}>No results logged.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {!showAdd ? (
        <button style={{ ...s.logBtn, marginTop: 12 }} onClick={() => setShowAdd(true)}>+ Add Result</button>
      ) : (
        <div style={{ ...s.formBox, marginTop: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 8, marginBottom: 10 }}>
            {[
              { key: "name",    label: "Test Name", ph: "Glucose" },
              { key: "value",   label: "Value",     ph: "94" },
              { key: "unit",    label: "Unit",      ph: "mg/dL" },
              { key: "refLow",  label: "Ref Low",   ph: "70" },
              { key: "refHigh", label: "Ref High",  ph: "100" },
            ].map(f => (
              <div key={f.key}>
                <label style={s.miniLabel}>{f.label}</label>
                <input style={s.miniInput} placeholder={f.ph} value={form[f.key]} onChange={e => setForm(ff => ({ ...ff, [f.key]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={s.saveBtn} onClick={addResult}>Save</button>
            <button style={s.cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
