export const today = () => new Date().toISOString().split("T")[0];

export const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
};

export const fmtDate = (d) => {
  if (!d) return "";
  const p = d.split("-");
  return `${p[1]}/${p[2]}`;
};
