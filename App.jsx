import KPICards from "./components/KPICards";
import EmployeeTable from "./components/EmployeeTable";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="masthead-left">
          <div className="eyebrow">Day 04 · React Query &amp; API Integration</div>
          <h1>Workforce Analytics — Duty Roster</h1>
          <p>Live headcount, KPIs, and staffing status</p>
        </div>
        <div className="board-status">
          <span className="led" />
          BOARD SYNCED
        </div>
      </header>

      <main className="app-main">
        <KPICards />
        <EmployeeTable />
      </main>
    </div>
  );
}

export default App;