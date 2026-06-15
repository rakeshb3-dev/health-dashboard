import { createContext, useContext } from "react";

export const DARK = {
  isDark:      true,
  bg:          "#0a0c10",
  card:        "#13161d",
  cardHeader:  "#0f111a",
  input:       "#0d0f14",
  metricBox:   "#0d0f14",
  tooltip:     "#1a1e28",
  border:      "#1f2531",
  borderModal: "#252a38",
  textDim:     "#374151",
  textMuted:   "#4b5563",
  textSec:     "#6b7280",
  textTer:     "#9ca3af",
  textInput:   "#e5e7eb",
  text:        "#f9fafb",
  gridLine:    "rgba(255,255,255,0.02)",
  accent:      "#5eead4",
  accentFg:    "#0a0c10",
  logBtnBg:    "none",
};

export const LIGHT = {
  isDark:      false,
  bg:          "#f0f4f8",
  card:        "#ffffff",
  cardHeader:  "#f8fafc",
  input:       "#f1f5f9",
  metricBox:   "#f1f5f9",
  tooltip:     "#ffffff",
  border:      "#e2e8f0",
  borderModal: "#cbd5e1",
  textDim:     "#94a3b8",
  textMuted:   "#64748b",
  textSec:     "#475569",
  textTer:     "#64748b",
  textInput:   "#1e293b",
  text:        "#0f172a",
  gridLine:    "rgba(0,0,0,0.05)",
  accent:      "#0d9488",
  accentFg:    "#ffffff",
  logBtnBg:    "none",
};

export const ThemeContext = createContext(DARK);
export const useTheme = () => useContext(ThemeContext);
