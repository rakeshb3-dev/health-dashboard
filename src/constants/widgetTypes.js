export const WIDGET_TYPES = {
  vitals:      { label: "Vital Signs",    icon: "♥", color: "#f87171", desc: "Track heart rate, blood pressure, SpO₂, and temperature" },
  labs:        { label: "Lab Results",    icon: "⬡", color: "#38bdf8", desc: "Log and monitor lab test values with reference ranges" },
  bmi:         { label: "Weight & BMI",   icon: "◎", color: "#84cc16", desc: "Track weight and body mass index over time" },
  medications: { label: "Medications",    icon: "⊕", color: "#f59e0b", desc: "Manage current prescriptions and OTC medications" },
  notes:       { label: "Clinical Notes", icon: "≡", color: "#a78bfa", desc: "Free-form clinical notes and observations" },
  symptoms:    { label: "Symptoms",       icon: "△", color: "#fb923c", desc: "Log symptoms with severity ratings" },
  sleep:       { label: "Sleep Tracker",  icon: "◑", color: "#818cf8", desc: "Monitor nightly sleep duration and quality" },
};

export const WIDGET_DEFAULT_DATA = {
  vitals:      { readings: [] },
  labs:        { results: [] },
  bmi:         { heightCm: 170, readings: [] },
  medications: { meds: [] },
  notes:       { note: "", updatedAt: null },
  symptoms:    { symptoms: [] },
  sleep:       { logs: [] },
};
