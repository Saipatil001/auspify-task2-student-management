import { useEffect } from "react";

export default function StudentDetails({ student, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const added = new Date(student.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <div className="overlay" onClick={onClose}>
      <div className="details" role="dialog" aria-modal="true" aria-label="Student details"
        onClick={(e) => e.stopPropagation()}>
        <div className="details-head">
          <span className="avatar">{student.name.charAt(0).toUpperCase()}</span>
          <div>
            <h2>{student.name}</h2>
            <p className="muted">{student.rollNo}</p>
          </div>
        </div>
        <dl>
          <dt>Department</dt><dd>{student.department}</dd>
          <dt>Year</dt><dd>{student.year}</dd>
          <dt>Email</dt><dd>{student.email}</dd>
          <dt>Phone</dt><dd>{student.phone || "Not added"}</dd>
          <dt>Added on</dt><dd>{added}</dd>
        </dl>
        <button className="btn primary" onClick={onClose} autoFocus>Close</button>
      </div>
    </div>
  );
}
