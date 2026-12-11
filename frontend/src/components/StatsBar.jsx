// Summary strip: totals + how students split across the four years
export default function StatsBar({ students }) {
  const departments = new Set(students.map((s) => s.department.trim().toLowerCase()));
  const byYear = [1, 2, 3, 4].map((y) => students.filter((s) => s.year === y).length);

  return (
    <section className="stats" aria-label="Summary">
      <div className="stat">
        <span className="stat-num">{students.length}</span>
        <span className="stat-label">Students enrolled</span>
      </div>
      <div className="stat">
        <span className="stat-num">{departments.size}</span>
        <span className="stat-label">Departments</span>
      </div>
      <div className="stat year-split">
        <span className="stat-label">Students by year</span>
        <div className="bar" role="img"
          aria-label={`Year 1: ${byYear[0]}, Year 2: ${byYear[1]}, Year 3: ${byYear[2]}, Year 4: ${byYear[3]}`}>
          {students.length === 0 && <span className="seg empty" style={{ flexGrow: 1 }} />}
          {byYear.map((n, i) => n > 0 && <span key={i} className={`seg y${i + 1}`} style={{ flexGrow: n }} />)}
        </div>
        <div className="legend">
          {byYear.map((n, i) => (
            <span key={i}><i className={`dot y${i + 1}`} />Year {i + 1}: {n}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
