import { useEffect, useMemo, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentTable from "./components/StudentTable.jsx";
import StudentDetails from "./components/StudentDetails.jsx";
import StatsBar from "./components/StatsBar.jsx";
import { getStudents, createStudent, updateStudent, deleteStudent } from "./api.js";

function initialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch { /* storage unavailable, fall through */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [sort, setSort] = useState({ key: "name", dir: "asc" });
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);

  async function loadStudents() {
    try {
      setError("");
      setStudents(await getStudents());
    } catch (err) {
      setError(`Couldn't load students: ${err.message}. Check that the backend is running.`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadStudents(); }, []);

  const departments = useMemo(
    () => [...new Set(students.map((s) => s.department))].sort((a, b) => a.localeCompare(b)),
    [students]
  );

  // Search, filter and sort all happen in the browser, so the UI feels instant
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = students.filter(
      (s) =>
        (!q || [s.name, s.rollNo, s.department, s.email].some((v) => v?.toLowerCase().includes(q))) &&
        (!deptFilter || s.department === deptFilter) &&
        (!yearFilter || String(s.year) === yearFilter)
    );
    return list.sort((a, b) => {
      const av = a[sort.key], bv = b[sort.key];
      const c = typeof av === "number" ? av - bv : String(av).localeCompare(String(bv), undefined, { numeric: true });
      return sort.dir === "asc" ? c : -c;
    });
  }, [students, search, deptFilter, yearFilter, sort]);

  const isFiltered = Boolean(search || deptFilter || yearFilter);

  function handleSort(key) {
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
  }

  function flash(message) {
    setNotice(message);
    setTimeout(() => setNotice(""), 2500);
  }

  async function handleSave(data) {
    if (editing) {
      await updateStudent(editing._id, data);
      flash("Student updated");
      setEditing(null);
    } else {
      await createStudent(data);
      flash("Student added");
    }
    loadStudents();
  }

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.name}? This can't be undone.`)) return;
    try {
      await deleteStudent(student._id);
      flash("Student deleted");
      if (viewing?._id === student._id) setViewing(null);
      if (editing?._id === student._id) setEditing(null);
      loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  function exportCsv() {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["Roll No", "Name", "Department", "Year", "Email", "Phone"];
    const rows = visible.map((s) => [s.rollNo, s.name, s.department, s.year, s.email, s.phone].map(esc).join(","));
    const blob = new Blob([[header.join(","), ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="page">
      <header className="masthead">
        <div>
          <h1>Student Records</h1>
          <p className="tagline">Add, find and manage every student in one place.</p>
        </div>
        <div className="header-actions">
          <button className="btn ghost" onClick={exportCsv} disabled={visible.length === 0}>
            Export CSV
          </button>
          <button className="btn ghost" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Switch colour theme">
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </header>

      <StatsBar students={students} />

      {notice && <div className="toast" role="status">{notice}</div>}

      <main className="layout">
        <section className="panel form-panel">
          <StudentForm
            key={editing?._id || "new"}
            initial={editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </section>

        <section className="panel list-panel">
          <div className="toolbar">
            <input
              className="search"
              type="search"
              placeholder="Search by name, roll number, department or email"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search students"
            />
            <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} aria-label="Filter by department">
              <option value="">All departments</option>
              {departments.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} aria-label="Filter by year">
              <option value="">All years</option>
              {[1, 2, 3, 4].map((y) => <option key={y} value={y}>Year {y}</option>)}
            </select>
          </div>

          <p className="result-count">
            Showing {visible.length} of {students.length}
            {isFiltered && (
              <button className="link" onClick={() => { setSearch(""); setDeptFilter(""); setYearFilter(""); }}>
                Clear filters
              </button>
            )}
          </p>

          {error && <p className="error">{error}</p>}

          {loading ? (
            <p className="muted">Loading students…</p>
          ) : (
            <StudentTable
              students={visible}
              sort={sort}
              onSort={handleSort}
              onView={setViewing}
              onEdit={setEditing}
              onDelete={handleDelete}
              filtered={isFiltered}
            />
          )}
        </section>
      </main>

      {viewing && <StudentDetails student={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
