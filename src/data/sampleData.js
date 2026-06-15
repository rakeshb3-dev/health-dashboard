import { today, daysAgo } from "../utils/dateHelpers";

export const INITIAL_WIDGETS = [
  {
    id: 1, type: "vitals", title: "Vital Signs",
    data: {
      readings: [
        { date: daysAgo(6), hr: 74, sbp: 122, dbp: 80, spo2: 97, temp: 98.2 },
        { date: daysAgo(5), hr: 68, sbp: 118, dbp: 76, spo2: 98, temp: 98.4 },
        { date: daysAgo(4), hr: 72, sbp: 120, dbp: 78, spo2: 99, temp: 98.1 },
        { date: daysAgo(3), hr: 78, sbp: 125, dbp: 82, spo2: 97, temp: 98.6 },
        { date: daysAgo(2), hr: 70, sbp: 116, dbp: 74, spo2: 98, temp: 98.3 },
        { date: daysAgo(1), hr: 75, sbp: 121, dbp: 79, spo2: 98, temp: 98.5 },
        { date: today(),    hr: 71, sbp: 119, dbp: 77, spo2: 99, temp: 98.2 },
      ],
    },
  },
  {
    id: 2, type: "labs", title: "Lab Results",
    data: {
      results: [
        { id: 1, name: "Glucose",    value: 94,  unit: "mg/dL", refLow: 70,  refHigh: 100, date: daysAgo(14) },
        { id: 2, name: "HbA1c",      value: 5.4, unit: "%",     refLow: 4,   refHigh: 5.7, date: daysAgo(14) },
        { id: 3, name: "Total Chol", value: 198, unit: "mg/dL", refLow: 0,   refHigh: 200, date: daysAgo(14) },
        { id: 4, name: "LDL",        value: 115, unit: "mg/dL", refLow: 0,   refHigh: 100, date: daysAgo(14) },
        { id: 5, name: "HDL",        value: 58,  unit: "mg/dL", refLow: 40,  refHigh: 999, date: daysAgo(14) },
        { id: 6, name: "Creatinine", value: 0.9, unit: "mg/dL", refLow: 0.6, refHigh: 1.2, date: daysAgo(14) },
      ],
    },
  },
  {
    id: 3, type: "medications", title: "Medications",
    data: {
      meds: [
        { id: 1, name: "Lisinopril",   dose: "10 mg",  freq: "Once daily",  status: "active", start: daysAgo(180) },
        { id: 2, name: "Atorvastatin", dose: "20 mg",  freq: "Once daily",  status: "active", start: daysAgo(90)  },
        { id: 3, name: "Metformin",    dose: "500 mg", freq: "Twice daily", status: "active", start: daysAgo(365) },
        { id: 4, name: "Aspirin",      dose: "81 mg",  freq: "Once daily",  status: "active", start: daysAgo(730) },
      ],
    },
  },
  {
    id: 4, type: "bmi", title: "Weight & BMI",
    data: {
      heightCm: 175,
      readings: [
        { date: daysAgo(30), weight: 82.4 },
        { date: daysAgo(23), weight: 81.9 },
        { date: daysAgo(16), weight: 81.5 },
        { date: daysAgo(9),  weight: 81.0 },
        { date: daysAgo(2),  weight: 80.6 },
        { date: today(),     weight: 80.2 },
      ],
    },
  },
];
