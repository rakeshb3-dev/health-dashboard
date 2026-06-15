export const calcBMI = (kg, cm) => +((kg / ((cm / 100) ** 2)).toFixed(1));

export const bmiCategory = (bmi) =>
  bmi < 18.5 ? { label: "Underweight", color: "#38bdf8" }
  : bmi < 25  ? { label: "Normal",      color: "#4ade80" }
  : bmi < 30  ? { label: "Overweight",  color: "#f59e0b" }
  :             { label: "Obese",        color: "#f87171" };

export const labStatus = (v, lo, hi) =>
  v < lo  ? { label: "L", color: "#38bdf8" }
  : v > hi ? { label: "H", color: "#f87171" }
  :          { label: "N", color: "#4ade80" };
