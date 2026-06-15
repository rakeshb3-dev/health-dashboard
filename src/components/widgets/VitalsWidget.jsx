import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useTheme } from "../../context/ThemeContext";
import { ws, chartProps } from "../../styles/widgetStyles";
import { today, fmtDate } from "../../utils/dateHelpers";

export default function VitalsWidget({ data, onUpdate }) {
  const t  = useTheme();
  const s  = ws(t);
  const cp = chartProps(t);
  const [showLog, setShowLog] = useState(false);
  const [form, setForm]       = useState({ hr: "", sbp: "", dbp: "", spo2: "", temp: "" });

  const latest = data.readings[data.readings.length - 1] || {};

  const logReading = () => {
    if (!form.hr && !form.sbp) return;
    onUpdate({ readings: [...data.readings, {
      date: today(),
      hr:   +form.hr   || latest.hr,
      sbp:  +form.sbp  || latest.sbp,
      dbp:  +form.dbp  || latest.dbp,
      spo2: +form.spo2 || latest.spo2,
      temp: +form.temp || latest.temp,
    }]});
    setForm({ hr: "", sbp: "", dbp: "", spo2: "", temp: "" });
    setShowLog(false);
  };

  const metrics = [
    { key: "hr",   label: "HR",     unit: "bpm",  lo: 60, hi: 100, color: "#f87171" },
    { key: "sbp",  label: "Sys BP", unit: "mmHg", lo: 90, hi: 120, color: "#fb923c" },
    { key: "dbp",  label: "Dia BP", unit: "mmHg", lo: 60, hi: 80,  color: "#f59e0b" },
    { key: "spo2", label: "SpO₂",   unit: "%",    lo: 95, hi: 100, color: "#5eead4" },
    { key: "temp", label: "Temp",   unit: "°F",   lo: 97, hi: 99,  color: "#4ade80" },
  ];

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginBottom: 14 }}>
        {metrics.map(m => {
          const val = latest[m.key];
          const ok  = val !== undefined && val >= m.lo && val <= m.hi;
          return (
            <div key={m.key} style={s.metricBox}>
              <div style={s.metricLbl}>{m.label}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: val === undefined ? t.textDim : ok ? m.color : "#f87171", lineHeight: 1 }}>{val ?? "—"}</div>
              <div style={{ fontSize: 9, color: t.textDim, marginTop: 2 }}>{m.unit}</div>
            </div>
          );
        })}
      </div>
      <div style={{ height: 96, marginBottom: 12 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.readings} margin={{ top: 4, right: 4, bottom: 0, left: -28 }}>
            <CartesianGrid {...cp.grid} />
            <XAxis dataKey="date" tickFormatter={fmtDate} tick={cp.tick} />
            <YAxis tick={cp.tick} />
            <Tooltip {...cp.tooltip} />
            <Line type="monotone" dataKey="hr"   stroke="#f87171" dot={false} strokeWidth={1.5} name="HR (bpm)" />
            <Line type="monotone" dataKey="sbp"  stroke="#fb923c" dot={false} strokeWidth={1.5} name="Systolic" />
            <Line type="monotone" dataKey="spo2" stroke="#5eead4" dot={false} strokeWidth={1.5} name="SpO₂ (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {!showLog ? (
        <button style={s.logBtn} onClick={() => setShowLog(true)}>+ Log Reading</button>
      ) : (
        <div style={s.formBox}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginBottom: 10 }}>
            {metrics.map(m => (
              <div key={m.key}>
                <label style={s.miniLabel}>{m.label}</label>
                <input style={s.miniInput} type="number" placeholder={String(latest[m.key] || "")} value={form[m.key]} onChange={e => setForm(f => ({ ...f, [m.key]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={s.saveBtn} onClick={logReading}>Save</button>
            <button style={s.cancelBtn} onClick={() => setShowLog(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
