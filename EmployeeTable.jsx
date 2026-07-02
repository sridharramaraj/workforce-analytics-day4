import { useState } from "react";
import { useEmployees } from "../hooks/useEmployees";
import { useDepartments } from "../hooks/useDepartments";
import "./EmployeeTable.css";

const STATUS_OPTIONS = ["All", "Active", "On Leave", "Exited"];
const PAGE_SIZE = 10;

export default function EmployeeTable() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const { data: departments } = useDepartments();

  const { data, isLoading, isError, error, isFetching } = useEmployees({
    page,
    limit: PAGE_SIZE,
    search,
    department: department === "All" ? undefined : department,
    status: status === "All" ? undefined : status,
  });

  const employees = data?.results ?? [];
  const totalPages = Math.ceil((data?.total ?? 0) / PAGE_SIZE);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div className="wa-panel">
      <div className="wa-panel__header">
        <h2 className="wa-panel__title">
          <span className="wa-dot" /> Employee Directory
        </h2>
        {isFetching && !isLoading && <span className="wa-sync-badge">Syncing…</span>}
      </div>

      <div className="wa-controls">
        <input
          className="wa-input"
          type="text"
          placeholder="Search by name, role, ID…"
          value={search}
          onChange={handleSearchChange}
        />

        <select
          className="wa-select"
          value={department}
          onChange={(e) => { setDepartment(e.target.value); setPage(1); }}
        >
          <option value="All">All Departments</option>
          {departments?.map((d) => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>

        <select
          className="wa-select"
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {isLoading && <div className="wa-state">Loading employees…</div>}
      {isError && <div className="wa-state wa-state--error">{error.message}</div>}

      {!isLoading && !isError && (
        <>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 && (
                <tr><td colSpan={4} className="wa-empty">No employees match your filters.</td></tr>
              )}
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    <div className="wa-employee">
                      <div className="wa-avatar">{emp.name?.[0]}</div>
                      <div>
                        <div className="wa-employee__name">{emp.name}</div>
                        <div className="wa-employee__id">#{emp.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>{emp.department}</td>
                  <td>{emp.role}</td>
                  <td>
                    <span className={`wa-status wa-status--${emp.status?.toLowerCase().replace(" ", "-")}`}>
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="wa-pagination">
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>← Prev</button>
            <span>Page {page} of {totalPages || 1}</span>
            <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next →</button>
          </div>
        </>
      )}
    </div>
  );
}