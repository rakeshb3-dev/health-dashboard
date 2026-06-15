import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useTheme } from "../../context/ThemeContext";
import { ws, chartProps } from "../../styles/widgetStyles";
import { today, fmtDate } from "../../utils/dateHelpers";
import { calcBMI, bmiCategory } from "../../utils/healthCalcs";

export default function BMIWidget({ data, onUpdate }) {
  const t  = useTheme();
  const s  = ws(t);
  const cp = chartProps(t);
  const [showLog, setShowLog] = useState(false);
  const [form, setForm]       = useState({ weight: "", height: String(data.heightCm) });

  const latest    = data.readings[data.readings.length - 1];
  const bmi       = latest ? calcBMI(latest.weight, data.heightCm) : null;
  const category  = bmi ? bmiCategory(bmi) : null;
  const chartData = data.readings.map(r => ({ date: r.date, weight: r.weight, bmi: calcBMI(r.weight, data.heightCm) }));
  const bmiPct    = bmi ? Math.min(Math.max((bmi - 15) / 25 * 100, 0), 100) : 0;

  const logWeight = () => {
    if (!form.weight) return;
    onUpdate({ heightCm: +form.height || data.heightCm, readings: [...data.readings, { date: today(), weight: +form.weight }] });
    setForm(f => ({ ...f, weight: "" }));
    setShowLog(false);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 16, marginBottom: 14, alignItems: "flex-start" }}>
        <div style={{ textAlign: "center", flex: "0 0 auto", minWidth: 80 }}>
          <div style={{ fontSize: 46, fontWeight: 800, color: category?.color || t.accent, lineHeight: 1 }}>{bmi ?? "—"}</div>
          <div style={{ fontSize: 10, letterSpacing: "0.1em", color: category?.color || t.textMuted, textTransform: "uppercase", marginTop: 4 }}>{category?.label || "BMI"}</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
            <div style={s.metricBox}>
              <div style={s.metricLbl}>Weight</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: t.text }}>{latest?.weight ?? "—"} <span style={{ fontSize: 11, color: t.textMuted }}>kg</span></div>
            </div>
            <div style={s.metricBox}>
              <div style={s.metricLbl}>Height</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: t.text }}>{data.heightCm} <span style={{ fontSize: 11, color: t.textMuted }}>cm</span></div>
            </div>
          </div>
          <div style={{ height: 6, background: "linear-gradient(90deg,#38bdf8 20%,#4ade80 40%,#f59e0b 60%,#f87171 80%)", borderRadius: 3, position: "relative" }}>
            {bmi && <div style={{ position: "absolute", top: -3, left: `${bmiPct}%`, width: 12, height: 12, background: t.card, borderRadius: "50%", transform: "translateX(-50%)", boxShadow: `0 0 6px ${category.color}, 0 0 0 2px ${category.color}` }} />}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 8, color: t.textDim, marginTop: 3 }}>
            <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
          </div>
        </div>
      </div>
      <div style={{ height: 80, marginBottom: 12 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -28 }}>
            <CartesianGrid {...cp.grid} />
            <XAxis dataKey="date" tickFormatter={fmtDate} tick={cp.tick} />
            <YAxis tick={cp.tick} domain={["auto", "auto"]} />
            <Tooltip {...cp.tooltip} />
            <Line type="monotone" dataKey="weight" stroke="#84cc16" dot={false} strokeWidth={1.5} name="Weight (kg)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {!showLog ? (
        <button style={s.logBtn} onClick={() => setShowLog(true)}>+ Log Weight</button>
      ) : (
        <div style={s.formBox}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
            <div>
              <label style={s.miniLabel}>Weight (kg)</label>
              <input style={s.miniInput} type="number" step="0.1" placeholder={String(latest?.weight || "")} value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} />
            </div>
            <div>
              <label style={s.miniLabel}>Height (cm)</label>
              <input style={s.miniInput} type="number" placeholder={String(data.heightCm)} value={form.height} onChange={e => setForm(f => ({ ...f, height: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={s.saveBtn} onClick={logWeight}>Save</button>
            <button style={s.cancelBtn} onClick={() => setShowLog(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
