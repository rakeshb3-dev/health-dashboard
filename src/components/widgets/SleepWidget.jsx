import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";
import { useTheme } from "../../context/ThemeContext";
import { ws, chartProps } from "../../styles/widgetStyles";
import { today, fmtDate } from "../../utils/dateHelpers";

export default function SleepWidget({ data, onUpdate }) {
  const t  = useTheme();
  const s  = ws(t);
  const cp = chartProps(t);
  const [showLog, setShowLog] = useState(false);
  const [form, setForm]       = useState({ hours: "", quality: "3" });

  const logs      = data.logs || [];
  const last7     = logs.slice(-7);
  const avg       = last7.length ? (last7.reduce((a, l) => a + l.hours, 0) / last7.length).toFixed(1) : "—";
  const latest    = last7[last7.length - 1];
  const qualLabel = (q) => ["", "Poor", "Fair", "Good", "Excellent"][q] || "—";
  const qualColor = (q) => ["", "#f87171", "#f59e0b", "#4ade80", "#5eead4"][q] || t.textDim;

  const addLog = () => {
    if (!form.hours) return;
    onUpdate({ logs: [...logs, { date: today(), hours: +form.hours, quality: +form.quality }] });
    setForm({ hours: "", quality: "3" });
    setShowLog(false);
  };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 14 }}>
        <div style={s.metricBox}>
          <div style={s.metricLbl}>7-Day Avg</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#818cf8" }}>{avg}</div>
          <div style={{ fontSize: 9, color: t.textDim }}>hrs</div>
        </div>
        <div style={s.metricBox}>
          <div style={s.metricLbl}>Last Night</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#a5b4fc" }}>{latest?.hours ?? "—"}</div>
          <div style={{ fontSize: 9, color: t.textDim }}>hrs</div>
        </div>
        <div style={s.metricBox}>
          <div style={s.metricLbl}>Quality</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: qualColor(latest?.quality || 0), marginTop: 4 }}>{qualLabel(latest?.quality || 0)}</div>
        </div>
      </div>
      {last7.length > 0 && (
        <div style={{ height: 90, marginBottom: 12 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7} margin={{ top: 4, right: 4, bottom: 0, left: -28 }}>
              <CartesianGrid {...cp.grid} vertical={false} />
              <XAxis dataKey="date" tickFormatter={fmtDate} tick={cp.tick} />
              <YAxis tick={cp.tick} domain={[0, 12]} />
              <Tooltip {...cp.tooltip} />
              <ReferenceLine y={8} stroke={t.textDim} strokeDasharray="4 4" label={{ value: "8h", fill: t.textDim, fontSize: 9 }} />
              <Bar dataKey="hours" fill="#818cf8" radius={[3, 3, 0, 0]} name="Hours Slept" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
      {!showLog ? (
        <button style={s.logBtn} onClick={() => setShowLog(true)}>+ Log Sleep</button>
      ) : (
        <div style={s.formBox}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
            <div>
              <label style={s.miniLabel}>Hours Slept</label>
              <input style={s.miniInput} type="number" min="0" max="24" step="0.5" placeholder="7.5" value={form.hours} onChange={e => setForm(f => ({ ...f, hours: e.target.value }))} />
            </div>
            <div>
              <label style={s.miniLabel}>Quality</label>
              <select style={{ ...s.miniInput, appearance: "none" }} value={form.quality} onChange={e => setForm(f => ({ ...f, quality: e.target.value }))}>
                <option value="1">1 – Poor</option>
                <option value="2">2 – Fair</option>
                <option value="3">3 – Good</option>
                <option value="4">4 – Excellent</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={s.saveBtn} onClick={addLog}>Save</button>
            <button style={s.cancelBtn} onClick={() => setShowLog(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
