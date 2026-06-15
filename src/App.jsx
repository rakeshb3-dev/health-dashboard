import { useState } from "react";
import { ThemeContext, DARK, LIGHT } from "./context/ThemeContext";
import Widget from "./components/Widget";
import AddWidgetModal from "./components/AddWidgetModal";
import ThemeToggle from "./components/ThemeToggle";
import { INITIAL_WIDGETS } from "./data/sampleData";

export default function App() {
  const [isDark,      setIsDark]      = useState(true);
  const [widgets,     setWidgets]     = useState(INITIAL_WIDGETS);
  const [showAdd,     setShowAdd]     = useState(false);
  const [patientName, setPatientName] = useState("Jane Smith");
  const [editName,    setEditName]    = useState(false);

  const theme = isDark ? DARK : LIGHT;

  const addWidget    = (w)         => setWidgets(prev => [...prev, w]);
  const removeWidget = (id)        => setWidgets(prev => prev.filter(wd => wd.id !== id));
  const updateWidget = (id, data)  => setWidgets(prev => prev.map(wd => wd.id === id ? { ...wd, data } : wd));
  const renameWidget = (id, title) => setWidgets(prev => prev.map(wd => wd.id === id ? { ...wd, title } : wd));

  const activeMeds = widgets
    .filter(wd => wd.type === "medications")
    .reduce((n, wd) => n + (wd.data.meds?.filter(m => m.status === "active").length || 0), 0);

  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ minHeight: "100vh", background: theme.bg, color: theme.text, fontFamily: "'JetBrains Mono','Fira Code','Courier New',monospace", position: "relative", overflowX: "hidden", transition: "background 0.25s, color 0.25s" }}>
        <div style={{ position: "fixed", inset: 0, backgroundImage: `linear-gradient(${theme.gridLine} 1px,transparent 1px),linear-gradient(90deg,${theme.gridLine} 1px,transparent 1px)`, backgroundSize: "40px 40px", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 20px 60px", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontSize: 10, letterSpacing: "0.22em", color: theme.textDim, marginBottom: 6, textTransform: "uppercase" }}>Clinical Health Dashboard</div>
              {editName ? (
                <input
                  style={{ background: theme.input, border: `1px solid ${theme.border}`, borderRadius: 6, color: theme.textInput, fontFamily: "inherit", fontSize: 26, fontWeight: 800, padding: "4px 10px", outline: "none", maxWidth: 300, marginBottom: 4 }}
                  value={patientName}
                  onChange={e => setPatientName(e.target.value)}
                  onBlur={() => setEditName(false)}
                  onKeyDown={e => e.key === "Enter" && setEditName(false)}
                  autoFocus
                />
              ) : (
                <div style={{ fontSize: 28, fontWeight: 800, color: theme.text, letterSpacing: "-0.02em", cursor: "text" }} onDoubleClick={() => setEditName(true)} title="Double-click to edit">
                  {patientName}
                </div>
              )}
              <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 4 }}>
                {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                {!editName && <span style={{ marginLeft: 10, color: theme.textDim, fontSize: 10 }}>double-click name to edit</span>}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <ThemeToggle isDark={isDark} onToggle={() => setIsDark(d => !d)} />
                <button
                  style={{ background: theme.accent, color: theme.accentFg, border: "none", fontFamily: "inherit", fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", padding: "9px 18px", borderRadius: 5, cursor: "pointer" }}
                  onClick={() => setShowAdd(true)}
                >
                  + Add Widget
                </button>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <span style={{ fontSize: 10, letterSpacing: "0.08em", color: theme.textMuted, border: `1px solid ${theme.border}`, padding: "3px 10px", borderRadius: 20 }}>{widgets.length} widgets</span>
                {activeMeds > 0 && <span style={{ fontSize: 10, letterSpacing: "0.08em", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.3)", padding: "3px 10px", borderRadius: 20 }}>{activeMeds} active meds</span>}
              </div>
            </div>
          </div>

          {widgets.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px", color: theme.textDim }}>
              <div style={{ fontSize: 48, marginBottom: 16, color: theme.border }}>+</div>
              <div style={{ marginBottom: 6 }}>No widgets yet.</div>
              <div style={{ fontSize: 12, color: theme.textMuted }}>Click "Add Widget" to build your dashboard.</div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(480px,1fr))", gap: 16 }}>
              {widgets.map(wd => (
                <Widget
                  key={wd.id}
                  widget={wd}
                  onUpdate={(data) => updateWidget(wd.id, data)}
                  onRemove={() => removeWidget(wd.id)}
                  onRename={(title) => renameWidget(wd.id, title)}
                />
              ))}
            </div>
          )}
        </div>

        {showAdd && <AddWidgetModal onAdd={addWidget} onClose={() => setShowAdd(false)} />}
      </div>
    </ThemeContext.Provider>
  );
}
