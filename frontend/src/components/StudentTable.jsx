const COLORS = ["#22406e", "#b4371f", "#1f7a6b", "#7a4fa3", "#a8620f"];

function colorFor(name) {
  let sum = 0;
  for (const ch of name) sum += ch.charCodeAt(0);
  return COLORS[sum % COLORS.length];
}

function SortHeader({ label, field, sort, onSort }) {
  const active = sort.key === field;
  return (
    <th aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
      <button className="sort-btn" onClick={() => onSort(field)}>
        {label}
        <span className="arrow">{active ? (sort.dir === "asc" ? "▲" : "▼") : "↕"}</span>
      </button>
    </th>
  );
}

export default function StudentTable({ students, sort, onSort, onView, onEdit, onDelete, filtered }) {
  if (students.length === 0) {
    return (
      <div className="empty">
        <p className="empty-title">{filtered ? "No matching students" : "No students yet"}</p>
        <p>
          {filtered
            ? "Try a different name or roll number, or clear the filters."
            : "Fill in the form on the left to add the first student."}
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <SortHeader label="Student" field="name" sort={sort} onSort={onSort} />
            <SortHeader label="Roll no." field="rollNo" sort={sort} onSort={onSort} />
            <SortHeader label="Department" field="department" sort={sort} onSort={onSort} />
            <SortHeader label="Year" field="year" sort={sort} onSort={onSort} />
            <th><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>
                <div className="person">
                  <span className="avatar sm" style={{ background: colorFor(s.name) }}>
                    {s.name.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <div className="person-name">{s.name}</div>
                    <div className="person-email">{s.email}</div>
                  </div>
                </div>
              </td>
              <td className="roll">{s.rollNo}</td>
              <td><span className="badge">{s.department}</span></td>
              <td><span className={`pill y${s.year}`}>Year {s.year}</span></td>
              <td className="row-actions">
                <button className="link" onClick={() => onView(s)}>View</button>
                <button className="link" onClick={() => onEdit(s)}>Edit</button>
                <button className="link danger" onClick={() => onDelete(s)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
