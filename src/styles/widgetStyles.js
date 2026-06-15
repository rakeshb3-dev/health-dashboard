export const ws = (t) => ({
  miniLabel: { display: "block", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: t.textMuted, marginBottom: 4 },
  miniInput: { width: "100%", background: t.card, border: `1px solid ${t.border}`, borderRadius: 4, color: t.textInput, fontFamily: "inherit", fontSize: 12, padding: "7px 8px", outline: "none", boxSizing: "border-box" },
  logBtn:    { background: t.logBtnBg, border: `1px solid ${t.border}`, borderRadius: 4, color: t.textMuted, fontFamily: "inherit", fontSize: 11, letterSpacing: "0.05em", padding: "6px 12px", cursor: "pointer" },
  saveBtn:   { background: t.accent, border: "none", borderRadius: 4, color: t.accentFg, fontFamily: "inherit", fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", padding: "7px 16px", cursor: "pointer" },
  cancelBtn: { background: "none", border: `1px solid ${t.border}`, borderRadius: 4, color: t.textMuted, fontFamily: "inherit", fontSize: 11, padding: "7px 12px", cursor: "pointer" },
  removeBtn: { background: "none", border: `1px solid ${t.border}`, borderRadius: 4, color: t.textMuted, fontFamily: "inherit", fontSize: 11, padding: "3px 7px", cursor: "pointer" },
  th:        { padding: "8px 12px", fontSize: 9, letterSpacing: "0.1em", color: t.textMuted, textTransform: "uppercase", borderBottom: `1px solid ${t.border}`, textAlign: "left", fontWeight: 600 },
  td:        { padding: "9px 12px", color: t.textTer, fontSize: 12, borderBottom: `1px solid ${t.input}`, whiteSpace: "nowrap" },
  badge:     { display: "inline-block", fontSize: 9, fontWeight: 700, letterSpacing: "0.06em", padding: "1px 5px", borderRadius: 3, marginLeft: 6 },
  metricBox: { background: t.metricBox, borderRadius: 6, padding: "8px 10px", textAlign: "center" },
  metricLbl: { fontSize: 9, letterSpacing: "0.1em", color: t.textMuted, textTransform: "uppercase", marginBottom: 4 },
  formBox:   { background: t.metricBox, borderRadius: 6, padding: 12 },
});

export const chartProps = (t) => ({
  grid:    { strokeDasharray: "3 3", stroke: t.border },
  tick:    { fontSize: 9, fill: t.textMuted },
  tooltip: {
    contentStyle: { background: t.tooltip, border: `1px solid ${t.borderModal}`, borderRadius: 6, fontSize: 11, fontFamily: "inherit", color: t.text },
    labelStyle:   { color: t.textSec },
  },
});
