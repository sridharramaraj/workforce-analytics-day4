import { useKPIs } from "../hooks/useKPIs";
import "./KPICards.css";

export default function KPICards() {
  const { data, isLoading, isError, error } = useKPIs();

  if (isLoading) return <div className="wa-state">Loading KPIs…</div>;
  if (isError) return <div className="wa-state wa-state--error">{error.message}</div>;

  const cards = [
    { idx: "01", label: "Total Employees", value: data.totalEmployees },
    { idx: "02", label: "Active", value: data.activeEmployees },
    { idx: "03", label: "Attrition Rate", value: `${data.attritionRate}%` },
    { idx: "04", label: "Open Positions", value: data.openPositions },
    { idx: "05", label: "Avg Tenure", value: `${data.avgTenureYears} yrs` },
    { idx: "06", label: "Training Done", value: `${data.trainingCompletion}%` },
  ];

  return (
    <div className="kpi-grid">
      {cards.map((c) => (
        <div className="kpi-card" key={c.label}>
          <span className="kpi-card__index">STAT_{c.idx}</span>
          <div className="kpi-card__value">{c.value}</div>
          <div className="kpi-card__label">{c.label}</div>
        </div>
      ))}
    </div>
  );
}